import React, { createContext, useContext, useReducer, useMemo, useEffect, useCallback } from 'react';
import { runFullDesign } from '../engine/index.js';

export const DEFAULT_INPUTS = {
  fc:                  30,
  age:                 28,
  proportionDefective: 2.5,
  sdMode:              'nodata',
  sdCustom:            8,
  cementStrength:      '42.5',
  coarseAggType:       'uncrushed',
  fineAggType:         'uncrushed',
  maxSpecWC:           0.55,
  slumpRange:          '10-30',
  maxAggSize:          20,
  minCement:           290,
  maxCement:           null,
  relDensity:          2.6,
  densityOverride:     null,
  pct600:              70,
  faPctOverride:       null,
  trialVolume:         0.05,
};

const initialState = {
  inputs: { ...DEFAULT_INPUTS },
  results: null,
  currentStep: 1,
  maxReached: 1,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INPUT': {
      const newInputs = { ...state.inputs, [action.key]: action.value };
      return { ...state, inputs: newInputs };
    }
    case 'SET_STEP':
      return { ...state, currentStep: action.step };
    case 'ADVANCE': {
      const next = Math.min(state.currentStep + 1, 6);
      return { ...state, currentStep: next, maxReached: Math.max(state.maxReached, next) };
    }
    case 'GO_BACK': {
      const prev = Math.max(state.currentStep - 1, 1);
      return { ...state, currentStep: prev };
    }
    case 'RESET':
      return { ...initialState, results: runFullDesign(initialState.inputs) };
    case 'SET_RESULTS':
      return { ...state, results: action.results };
    default:
      return state;
  }
}

const MixDesignContext = createContext(null);

export function MixDesignProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    try {
      const results = runFullDesign(state.inputs);
      dispatch({ type: 'SET_RESULTS', results });
    } catch (e) {
      dispatch({ type: 'SET_RESULTS', results: { ok: false, error: "Calculation initialization error" } });
    }
  }, [state.inputs]);

  const setInput = useCallback((key, value) => {
    dispatch({ type: 'SET_INPUT', key, value });
  }, []);

  const setStep = useCallback((step) => {
    dispatch({ type: 'SET_STEP', step });
  }, []);

  const advance = useCallback(() => {
    dispatch({ type: 'ADVANCE' });
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: 'GO_BACK' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const value = useMemo(() => ({
    ...state,
    setInput,
    setStep,
    advance,
    goBack,
    reset,
  }), [state, setInput, setStep, advance, goBack, reset]);

  return (
    <MixDesignContext.Provider value={value}>
      {children}
    </MixDesignContext.Provider>
  );
}

export function useMixDesign() {
  const ctx = useContext(MixDesignContext);
  if (!ctx) throw new Error('useMixDesign must be used within MixDesignProvider');
  return ctx;
}
