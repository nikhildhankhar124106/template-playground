export interface Snippet {
  id: string;
  label: string;
  description: string;
  code: string;
  category: 'templatemark' | 'concerto' | 'typescript';
}

export interface SnippetCategory {
  name: string;
  icon: string;
  snippets: Snippet[];
}

export const SNIPPET_CATEGORIES: SnippetCategory[] = [
  {
    name: 'TemplateMark',
    icon: '📝',
    snippets: [
      {
        id: 'tm-conditional',
        label: 'Conditional Block',
        description: 'If-else conditional statement',
        code: `{{#if condition}}
  Content when true
{{else}}
  Content when false
{{/if}}`,
        category: 'templatemark',
      },
      {
        id: 'tm-computed',
        label: 'Computed Value',
        description: 'Computed expression',
        code: `{{= expression }}`,
        category: 'templatemark',
      },
      {
        id: 'tm-list',
        label: 'List Iteration',
        description: 'Iterate over a list',
        code: `{{#ulist items}}
- {{this}}
{{/ulist}}`,
        category: 'templatemark',
      },
      {
        id: 'tm-variable',
        label: 'Variable Reference',
        description: 'Reference a variable',
        code: `{{variableName}}`,
        category: 'templatemark',
      },
      {
        id: 'tm-clause',
        label: 'Basic Clause',
        description: 'Simple clause template',
        code: `This agreement is made on {{effectiveDate}} between {{party1}} and {{party2}}.`,
        category: 'templatemark',
      },
      {
        id: 'tm-optional',
        label: 'Optional Block',
        description: 'Optional content block',
        code: `{{#optional}}
  This content is optional
{{/optional}}`,
        category: 'templatemark',
      },
    ],
  },
  {
    name: 'Concerto',
    icon: '🏗️',
    snippets: [
      {
        id: 'concerto-concept',
        label: 'Concept Definition',
        description: 'Define a new concept',
        code: `concept MyConceptName {
  o String propertyName
  o DateTime timestamp
}`,
        category: 'concerto',
      },
      {
        id: 'concerto-enum',
        label: 'Enum Definition',
        description: 'Define an enumeration',
        code: `enum MyEnumName {
  o OPTION_ONE
  o OPTION_TWO
  o OPTION_THREE
}`,
        category: 'concerto',
      },
      {
        id: 'concerto-transaction',
        label: 'Transaction Definition',
        description: 'Define a transaction',
        code: `transaction MyTransaction {
  o String transactionId
  o DateTime timestamp
}`,
        category: 'concerto',
      },
      {
        id: 'concerto-relationship',
        label: 'Relationship',
        description: 'Define a relationship to another concept',
        code: `--> ConceptName relationshipName`,
        category: 'concerto',
      },
      {
        id: 'concerto-array',
        label: 'Array Property',
        description: 'Define an array property',
        code: `o String[] arrayPropertyName`,
        category: 'concerto',
      },
      {
        id: 'concerto-optional',
        label: 'Optional Property',
        description: 'Define an optional property',
        code: `o String optionalProperty optional`,
        category: 'concerto',
      },
    ],
  },
  {
    name: 'TypeScript',
    icon: '⚡',
    snippets: [
      {
        id: 'ts-date-format',
        label: 'Format Date',
        description: 'Format a date to string',
        code: `new Date().toLocaleDateString('en-US', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})`,
        category: 'typescript',
      },
      {
        id: 'ts-calculation',
        label: 'Basic Calculation',
        description: 'Perform a calculation',
        code: `const result = value1 + value2;`,
        category: 'typescript',
      },
      {
        id: 'ts-string-concat',
        label: 'String Concatenation',
        description: 'Concatenate strings',
        code: `const fullName = \`\${firstName} \${lastName}\`;`,
        category: 'typescript',
      },
      {
        id: 'ts-conditional',
        label: 'Conditional Expression',
        description: 'Ternary conditional',
        code: `const result = condition ? valueIfTrue : valueIfFalse;`,
        category: 'typescript',
      },
      {
        id: 'ts-array-map',
        label: 'Array Map',
        description: 'Transform array elements',
        code: `const transformed = array.map(item => item.property);`,
        category: 'typescript',
      },
      {
        id: 'ts-number-format',
        label: 'Format Number',
        description: 'Format number with decimals',
        code: `const formatted = number.toFixed(2);`,
        category: 'typescript',
      },
    ],
  },
];

// Helper function to get snippets by category
export function getSnippetsByCategory(category: 'templatemark' | 'concerto' | 'typescript'): Snippet[] {
  const categoryData = SNIPPET_CATEGORIES.find(cat => 
    cat.name.toLowerCase() === category
  );
  return categoryData?.snippets || [];
}

// Helper function to get all snippets
export function getAllSnippets(): Snippet[] {
  return SNIPPET_CATEGORIES.flatMap(cat => cat.snippets);
}
