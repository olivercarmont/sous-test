import { describe, it, expect, vi } from 'vitest';
import { alertTest } from './index.js';

describe('alertTest', () => {
  it('should alert "testtesttest"', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    alertTest();
    
    expect(alertSpy).toHaveBeenCalledWith('testtesttest');
    alertSpy.mockRestore();
  });
});