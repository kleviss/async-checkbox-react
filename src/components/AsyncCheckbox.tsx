'use client';

import { useActionState, useOptimistic, startTransition, useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { toggleCheckAction } from '@/actions/toggle-check';

// Define what our optimistic state looks like
type OptimisticState = {
  status: 'idle' | 'loading';
  checked: boolean;
};

function SingleAsyncCheckbox({ label }: { label: string }) {
  const [state, action, isPending] = useActionState(toggleCheckAction, {
    checked: false,
    error: null,
    success: false,
    timestamp: 0,
  });

  const [optimisticState, setOptimisticState] = useOptimistic<OptimisticState, 'loading'>(
    { status: 'idle', checked: state.checked },
    (current, newStatus) => ({
      ...current,
      status: newStatus,
    })
  );

  const [dismissedTimestamp, setDismissedTimestamp] = useState(state.timestamp);
  
  const isSnackbarOpen = !!state.error && state.timestamp !== dismissedTimestamp;

  const handleCloseSnackbar = () => {
    setDismissedTimestamp(state.timestamp);
  };

  const handleClick = () => {
    startTransition(() => {
      setOptimisticState('loading');
      action(state.checked);
    });
  };

  const isLoading = optimisticState.status === 'loading' || isPending;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Checkbox
          checked={state.checked}
          onClick={handleClick}
          inputProps={{ 'aria-label': label }}
          sx={{ 
            '& .MuiSvgIcon-root': { fontSize: 28 },
            pointerEvents: isLoading ? 'none' : 'auto',
            opacity: isLoading ? 0.5 : 1, // Dim the checkbox while loading
          }}
        />
        {isLoading && (
          <CircularProgress 
            size={16} 
            sx={{ 
              position: 'absolute', 
              left: '50%', 
              top: '50%', 
              marginLeft: '-8px', 
              marginTop: '-8px',
              pointerEvents: 'none' 
            }} 
          />
        )}
      </Box>
      <Typography>{label}</Typography>

      <Snackbar 
        open={isSnackbarOpen} 
        autoHideDuration={4000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {state.error}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default function AsyncCheckboxList() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 4 }}>
      <Typography variant="h6">Async Checkbox Row</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'row', gap: 4, flexWrap: 'wrap' }}>
        <SingleAsyncCheckbox label="Option 1" />
        <SingleAsyncCheckbox label="Option 2" />
        <SingleAsyncCheckbox label="Option 3" />
      </Box>
    </Box>
  );
}
