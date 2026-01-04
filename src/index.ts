type FunctionWithParametersType<P extends unknown[], R = void> = (
  ...props: P
) => R;

type Creator<
  P extends any[] = any[],
  R extends object = object,
> = FunctionWithParametersType<P, R>;

interface Action<Type extends string = string> { 
    type: Type
}

type ActionCreator<
  T extends string = string,
  C extends Creator = Creator,
> = C & Action<T>;


const REGISTERED_ACTION_TYPES: { [actionType: string]: number } = {};

function defineType<T extends string>(type: T, creator: Creator): ActionCreator<T> {
  return Object.defineProperty(creator, 'type', {
    value: type,
    writable: false,
  }) as ActionCreator<T>;
}

function createAction<T extends string>(type: T): ActionCreator<T, () => Action<T>> {
  REGISTERED_ACTION_TYPES[type] = (REGISTERED_ACTION_TYPES[type] || 0) + 1;
  const creator: Creator<any[],object> = () => ({ type });

  return defineType<T>(type, creator) as ActionCreator<T, () => Action<T>>;
}


console.log(createAction('SAMPLE_ACTION').type);
console.log(createAction('ANOTHER_ACTION')());
console.log('Registered Action Types:', REGISTERED_ACTION_TYPES);
