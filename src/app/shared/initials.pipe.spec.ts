import { InitialsPipe } from './initials.pipe';

describe('InitialsPipe', () => {
  const pipe = new InitialsPipe();

  it('returns the first letters of the first two words', () => {
    expect(pipe.transform('Priya Raman')).toBe('PR');
    expect(pipe.transform('  ana maria lopez ')).toBe('AM');
  });

  it('handles one word and empty values', () => {
    expect(pipe.transform('Madonna')).toBe('M');
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});
