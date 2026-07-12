import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { WaterProgress } from '../WaterProgress';
import '@testing-library/jest-dom';

describe('WaterProgress Component', () => {
  it('renders correct target and intake amount', () => {
    render(<WaterProgress targetWater={2000} intakeAmount={1000} />);
    
    expect(screen.getByText('2,000 mL')).toBeInTheDocument();
    expect(screen.getByText('1,000 mL 마심')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('shows warning when intake exceeds 150%', () => {
    render(<WaterProgress targetWater={2000} intakeAmount={3000} />);
    
    expect(screen.getByText('150%')).toBeInTheDocument();
    expect(screen.getByText(/너무 많은 수분을 섭취하셨습니다/)).toBeInTheDocument();
  });

  it('shows negative warning when intake is below 0', () => {
    render(<WaterProgress targetWater={2000} intakeAmount={-300} />);
    
    expect(screen.getByText('-15%')).toBeInTheDocument();
    expect(screen.getByText(/수분이 빚지고 있어요/)).toBeInTheDocument();
  });
});
