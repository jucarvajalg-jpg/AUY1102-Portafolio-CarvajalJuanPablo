import BirthDate from './__mocks__/BirthDate';

describe('DateValueObject', () => {
  describe('creation', () => {
    it('should create the object when the date is valid', () => {
      expect(() => new BirthDate('2000-01-15')).not.toThrow();
    });

    it('should throw an error when the date is invalid', () => {
      expect(() => new BirthDate('esto-no-es-una-fecha')).toThrow('Fecha invalida');
    });
  });

  describe('is before this date', () => {
    it('should return "true" if the date is before the other date', () => {
      const birthDate = new BirthDate('2000-01-15');

      expect(birthDate.isBeforeThisDate('2010-01-01')).toBe(true);
    });

    it('should return "false" if the date is after the other date', () => {
      const birthDate = new BirthDate('2020-01-15');

      expect(birthDate.isBeforeThisDate('2010-01-01')).toBe(false);
    });
  });
});