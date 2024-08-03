export function pluralize(singular: string): string {
    // Irregular nouns
    const irregulars: { [key: string]: string } = {
      'person': 'people',
      'man': 'men',
      'child': 'children',
      'foot': 'feet',
      'tooth': 'teeth',
      'goose': 'geese',
      'mouse': 'mice',
    };
  
    if (irregulars[singular.toLowerCase()]) {
      return irregulars[singular.toLowerCase()];
    }
  
    // Rules for regular nouns
    const rules: [RegExp, string][] = [
      [/(quiz)$/i, '$1zes'],
      [/^(ox)$/i, '$1en'],
      [/([m|l])ouse$/i, '$1ice'],
      [/(matr|vert|ind)ix|ex$/i, '$1ices'],
      [/(x|ch|ss|sh)$/i, '$1es'],
      [/([^aeiouy]|qu)y$/i, '$1ies'],
      [/(hive)$/i, '$1s'],
      [/(?:([^f])fe|([lr])f)$/i, '$1$2ves'],
      [/sis$/i, 'ses'],
      [/([ti])um$/i, '$1a'],
      [/(buffal|tomat)o$/i, '$1oes'],
      [/(bu)s$/i, '$1ses'],
      [/(alias|status)$/i, '$1es'],
      [/(octop|vir)us$/i, '$1i'],
      [/(ax|test)is$/i, '$1es'],
      [/s$/i, 's'],
      [/$/i, 's'],
    ];
  
    for (let [rule, replacement] of rules) {
      if (rule.test(singular)) {
        return singular.replace(rule, replacement);
      }
    }
  
    return singular;
  }
  