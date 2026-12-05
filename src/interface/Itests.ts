export interface ScannerProps {
  onPhaseChange: jest.Mock;
  onCapture: jest.Mock;
  onError: jest.Mock;
}

export interface ProcessorProps {
  onError: jest.Mock;
}
