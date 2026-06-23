import React from 'react';
import { SleekErrorBoundary } from './SleekErrorBoundary';

describe('Sleek Error Boundary', () => {
  it('instantiates successfully', () => {
    const el = <SleekErrorBoundary><div>Test</div></SleekErrorBoundary>;
    expect(el).toBeDefined();
  });
});
