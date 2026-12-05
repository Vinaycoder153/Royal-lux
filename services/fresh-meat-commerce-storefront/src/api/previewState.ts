export type PreviewDataState = 'data' | 'loading' | 'empty' | 'error';

const validStates: PreviewDataState[] = ['data', 'loading', 'empty', 'error'];

export function getPreviewState(): PreviewDataState {
  const query = new URLSearchParams(window.location.search).get('previewState');
  const stored = localStorage.getItem('previewState');
  const candidate = query ?? stored ?? 'data';
  if (validStates.includes(candidate as PreviewDataState)) {
    localStorage.setItem('previewState', candidate);
    return candidate as PreviewDataState;
  }
  return 'data';
}

export function setPreviewState(state: PreviewDataState): void {
  localStorage.setItem('previewState', state);
  window.location.reload();
}
