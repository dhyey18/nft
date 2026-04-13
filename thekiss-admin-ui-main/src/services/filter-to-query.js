const f2qOperatorMap = {
  equals: '=',
  contains: '=',
  endsWith: '=',
  startsWith: '=',
  is: '=',
  '=': '=',
  after: '^=',
  before: '$=',
};

export const filterToQuery = (filters) =>
  filters
    ?.map(filter =>
      `${filter.columnField}${f2qOperatorMap[filter.operatorValue]}${filter.value}`)
    .join('&');
