import assertString from './util/assertString';

const camelCase = /^[a-z][a-z0-9]*(?:[A-Z](?:[a-z0-9]+|(?=$)))*$/;

export default function isCamelCase(str) {
  assertString(str);
  return camelCase.test(str);
}
