import { DateValueObject } from '../../../../../src';

export default class BirthDate extends DateValueObject {
  constructor(value: string) {
    super(value);
  }

  protected throwErrorForInvalidDate(value: string): void {
    throw new Error(`Fecha invalida: ${value}`);
  }
}