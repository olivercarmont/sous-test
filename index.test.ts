import { describe, it, expect, vi } from 'vitest';
import { alertHi } from './index.js';

describe('alertHi', () => {
  it('should alert "hi"', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    alertHi();
    
    expect(alertSpy).toHaveBeenCalledWith('hi');
    
    alertSpy.mockRestore();
  });
});