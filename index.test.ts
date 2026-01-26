import { alertHi } from './index.js';

// Mock the global alert function
global.alert = jest.fn();

describe('alertHi', () => {
  beforeEach(() => {
    // Clear mock calls before each test
    (global.alert as jest.Mock).mockClear();
  });

  it('should alert "hihihi" when called', () => {
    alertHi();
    expect(global.alert).toHaveBeenCalledWith('hihihi');
    expect(global.alert).toHaveBeenCalledTimes(1);
  });
});