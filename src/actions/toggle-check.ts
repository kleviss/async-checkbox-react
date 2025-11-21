'use server';

export type ActionState = {
  checked: boolean;
  error: string | null;
  success: boolean;
  timestamp: number; // To force updates on same-error occurrences
};

export async function toggleCheckAction(
  currentState: ActionState,
  payload: boolean
): Promise<ActionState> {
  // Using the payload (desired state) is safer if we want to force a specific state,
  // but typically toggle logic relies on previous state.
  // However, the payload passed from the client is 'currentState.checked'.
  // Wait, in the client I called `action(state.checked)`.
  // If I passed `state.checked`, the payload is the *current* checked state.
  // So target is !payload.
  
  const currentChecked = payload; // The payload is what the client *saw* as current.
  const targetState = !currentChecked;

  console.log('Server Action: Starting delay...');
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Simulate failure
  const shouldFail = Math.random() < 0.3; 

  if (shouldFail) {
    return {
      checked: currentChecked, // Revert/Keep same
      error: 'Failed to update checkbox. Please try again.',
      success: false,
      timestamp: Date.now(),
    };
  }

  return {
    checked: targetState,
    error: null,
    success: true,
    timestamp: Date.now(),
  };
}
