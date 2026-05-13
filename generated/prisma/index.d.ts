
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model MstTeam
 * 
 */
export type MstTeam = $Result.DefaultSelection<Prisma.$MstTeamPayload>
/**
 * Model MstUser
 * 
 */
export type MstUser = $Result.DefaultSelection<Prisma.$MstUserPayload>
/**
 * Model MstSpace
 * 
 */
export type MstSpace = $Result.DefaultSelection<Prisma.$MstSpacePayload>
/**
 * Model MstTask
 * 
 */
export type MstTask = $Result.DefaultSelection<Prisma.$MstTaskPayload>
/**
 * Model MstTaskAssignee
 * ความสัมพันธ์ Task ↔ Assignee จาก ClickUp (หลายคนต่อ 1 task)
 */
export type MstTaskAssignee = $Result.DefaultSelection<Prisma.$MstTaskAssigneePayload>
/**
 * Model MstInt
 * 
 */
export type MstInt = $Result.DefaultSelection<Prisma.$MstIntPayload>
/**
 * Model Post
 * 
 */
export type Post = $Result.DefaultSelection<Prisma.$PostPayload>
/**
 * Model Account
 * 
 */
export type Account = $Result.DefaultSelection<Prisma.$AccountPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model VerificationToken
 * 
 */
export type VerificationToken = $Result.DefaultSelection<Prisma.$VerificationTokenPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more MstTeams
 * const mstTeams = await prisma.mstTeam.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more MstTeams
   * const mstTeams = await prisma.mstTeam.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.mstTeam`: Exposes CRUD operations for the **MstTeam** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MstTeams
    * const mstTeams = await prisma.mstTeam.findMany()
    * ```
    */
  get mstTeam(): Prisma.MstTeamDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mstUser`: Exposes CRUD operations for the **MstUser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MstUsers
    * const mstUsers = await prisma.mstUser.findMany()
    * ```
    */
  get mstUser(): Prisma.MstUserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mstSpace`: Exposes CRUD operations for the **MstSpace** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MstSpaces
    * const mstSpaces = await prisma.mstSpace.findMany()
    * ```
    */
  get mstSpace(): Prisma.MstSpaceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mstTask`: Exposes CRUD operations for the **MstTask** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MstTasks
    * const mstTasks = await prisma.mstTask.findMany()
    * ```
    */
  get mstTask(): Prisma.MstTaskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mstTaskAssignee`: Exposes CRUD operations for the **MstTaskAssignee** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MstTaskAssignees
    * const mstTaskAssignees = await prisma.mstTaskAssignee.findMany()
    * ```
    */
  get mstTaskAssignee(): Prisma.MstTaskAssigneeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mstInt`: Exposes CRUD operations for the **MstInt** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MstInts
    * const mstInts = await prisma.mstInt.findMany()
    * ```
    */
  get mstInt(): Prisma.MstIntDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.post`: Exposes CRUD operations for the **Post** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posts
    * const posts = await prisma.post.findMany()
    * ```
    */
  get post(): Prisma.PostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.account`: Exposes CRUD operations for the **Account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Accounts
    * const accounts = await prisma.account.findMany()
    * ```
    */
  get account(): Prisma.AccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.verificationToken`: Exposes CRUD operations for the **VerificationToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VerificationTokens
    * const verificationTokens = await prisma.verificationToken.findMany()
    * ```
    */
  get verificationToken(): Prisma.VerificationTokenDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    MstTeam: 'MstTeam',
    MstUser: 'MstUser',
    MstSpace: 'MstSpace',
    MstTask: 'MstTask',
    MstTaskAssignee: 'MstTaskAssignee',
    MstInt: 'MstInt',
    Post: 'Post',
    Account: 'Account',
    Session: 'Session',
    User: 'User',
    VerificationToken: 'VerificationToken'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "mstTeam" | "mstUser" | "mstSpace" | "mstTask" | "mstTaskAssignee" | "mstInt" | "post" | "account" | "session" | "user" | "verificationToken"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      MstTeam: {
        payload: Prisma.$MstTeamPayload<ExtArgs>
        fields: Prisma.MstTeamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MstTeamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MstTeamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>
          }
          findFirst: {
            args: Prisma.MstTeamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MstTeamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>
          }
          findMany: {
            args: Prisma.MstTeamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>[]
          }
          create: {
            args: Prisma.MstTeamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>
          }
          createMany: {
            args: Prisma.MstTeamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MstTeamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>[]
          }
          delete: {
            args: Prisma.MstTeamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>
          }
          update: {
            args: Prisma.MstTeamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>
          }
          deleteMany: {
            args: Prisma.MstTeamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MstTeamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MstTeamUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>[]
          }
          upsert: {
            args: Prisma.MstTeamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTeamPayload>
          }
          aggregate: {
            args: Prisma.MstTeamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMstTeam>
          }
          groupBy: {
            args: Prisma.MstTeamGroupByArgs<ExtArgs>
            result: $Utils.Optional<MstTeamGroupByOutputType>[]
          }
          count: {
            args: Prisma.MstTeamCountArgs<ExtArgs>
            result: $Utils.Optional<MstTeamCountAggregateOutputType> | number
          }
        }
      }
      MstUser: {
        payload: Prisma.$MstUserPayload<ExtArgs>
        fields: Prisma.MstUserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MstUserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MstUserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>
          }
          findFirst: {
            args: Prisma.MstUserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MstUserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>
          }
          findMany: {
            args: Prisma.MstUserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>[]
          }
          create: {
            args: Prisma.MstUserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>
          }
          createMany: {
            args: Prisma.MstUserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MstUserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>[]
          }
          delete: {
            args: Prisma.MstUserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>
          }
          update: {
            args: Prisma.MstUserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>
          }
          deleteMany: {
            args: Prisma.MstUserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MstUserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MstUserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>[]
          }
          upsert: {
            args: Prisma.MstUserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstUserPayload>
          }
          aggregate: {
            args: Prisma.MstUserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMstUser>
          }
          groupBy: {
            args: Prisma.MstUserGroupByArgs<ExtArgs>
            result: $Utils.Optional<MstUserGroupByOutputType>[]
          }
          count: {
            args: Prisma.MstUserCountArgs<ExtArgs>
            result: $Utils.Optional<MstUserCountAggregateOutputType> | number
          }
        }
      }
      MstSpace: {
        payload: Prisma.$MstSpacePayload<ExtArgs>
        fields: Prisma.MstSpaceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MstSpaceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MstSpaceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>
          }
          findFirst: {
            args: Prisma.MstSpaceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MstSpaceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>
          }
          findMany: {
            args: Prisma.MstSpaceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>[]
          }
          create: {
            args: Prisma.MstSpaceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>
          }
          createMany: {
            args: Prisma.MstSpaceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MstSpaceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>[]
          }
          delete: {
            args: Prisma.MstSpaceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>
          }
          update: {
            args: Prisma.MstSpaceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>
          }
          deleteMany: {
            args: Prisma.MstSpaceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MstSpaceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MstSpaceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>[]
          }
          upsert: {
            args: Prisma.MstSpaceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstSpacePayload>
          }
          aggregate: {
            args: Prisma.MstSpaceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMstSpace>
          }
          groupBy: {
            args: Prisma.MstSpaceGroupByArgs<ExtArgs>
            result: $Utils.Optional<MstSpaceGroupByOutputType>[]
          }
          count: {
            args: Prisma.MstSpaceCountArgs<ExtArgs>
            result: $Utils.Optional<MstSpaceCountAggregateOutputType> | number
          }
        }
      }
      MstTask: {
        payload: Prisma.$MstTaskPayload<ExtArgs>
        fields: Prisma.MstTaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MstTaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MstTaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>
          }
          findFirst: {
            args: Prisma.MstTaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MstTaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>
          }
          findMany: {
            args: Prisma.MstTaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>[]
          }
          create: {
            args: Prisma.MstTaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>
          }
          createMany: {
            args: Prisma.MstTaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MstTaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>[]
          }
          delete: {
            args: Prisma.MstTaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>
          }
          update: {
            args: Prisma.MstTaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>
          }
          deleteMany: {
            args: Prisma.MstTaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MstTaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MstTaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>[]
          }
          upsert: {
            args: Prisma.MstTaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskPayload>
          }
          aggregate: {
            args: Prisma.MstTaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMstTask>
          }
          groupBy: {
            args: Prisma.MstTaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<MstTaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.MstTaskCountArgs<ExtArgs>
            result: $Utils.Optional<MstTaskCountAggregateOutputType> | number
          }
        }
      }
      MstTaskAssignee: {
        payload: Prisma.$MstTaskAssigneePayload<ExtArgs>
        fields: Prisma.MstTaskAssigneeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MstTaskAssigneeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MstTaskAssigneeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>
          }
          findFirst: {
            args: Prisma.MstTaskAssigneeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MstTaskAssigneeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>
          }
          findMany: {
            args: Prisma.MstTaskAssigneeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>[]
          }
          create: {
            args: Prisma.MstTaskAssigneeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>
          }
          createMany: {
            args: Prisma.MstTaskAssigneeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MstTaskAssigneeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>[]
          }
          delete: {
            args: Prisma.MstTaskAssigneeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>
          }
          update: {
            args: Prisma.MstTaskAssigneeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>
          }
          deleteMany: {
            args: Prisma.MstTaskAssigneeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MstTaskAssigneeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MstTaskAssigneeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>[]
          }
          upsert: {
            args: Prisma.MstTaskAssigneeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstTaskAssigneePayload>
          }
          aggregate: {
            args: Prisma.MstTaskAssigneeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMstTaskAssignee>
          }
          groupBy: {
            args: Prisma.MstTaskAssigneeGroupByArgs<ExtArgs>
            result: $Utils.Optional<MstTaskAssigneeGroupByOutputType>[]
          }
          count: {
            args: Prisma.MstTaskAssigneeCountArgs<ExtArgs>
            result: $Utils.Optional<MstTaskAssigneeCountAggregateOutputType> | number
          }
        }
      }
      MstInt: {
        payload: Prisma.$MstIntPayload<ExtArgs>
        fields: Prisma.MstIntFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MstIntFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MstIntFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>
          }
          findFirst: {
            args: Prisma.MstIntFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MstIntFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>
          }
          findMany: {
            args: Prisma.MstIntFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>[]
          }
          create: {
            args: Prisma.MstIntCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>
          }
          createMany: {
            args: Prisma.MstIntCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MstIntCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>[]
          }
          delete: {
            args: Prisma.MstIntDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>
          }
          update: {
            args: Prisma.MstIntUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>
          }
          deleteMany: {
            args: Prisma.MstIntDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MstIntUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MstIntUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>[]
          }
          upsert: {
            args: Prisma.MstIntUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MstIntPayload>
          }
          aggregate: {
            args: Prisma.MstIntAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMstInt>
          }
          groupBy: {
            args: Prisma.MstIntGroupByArgs<ExtArgs>
            result: $Utils.Optional<MstIntGroupByOutputType>[]
          }
          count: {
            args: Prisma.MstIntCountArgs<ExtArgs>
            result: $Utils.Optional<MstIntCountAggregateOutputType> | number
          }
        }
      }
      Post: {
        payload: Prisma.$PostPayload<ExtArgs>
        fields: Prisma.PostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findFirst: {
            args: Prisma.PostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findMany: {
            args: Prisma.PostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          create: {
            args: Prisma.PostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          createMany: {
            args: Prisma.PostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          delete: {
            args: Prisma.PostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          update: {
            args: Prisma.PostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          deleteMany: {
            args: Prisma.PostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          upsert: {
            args: Prisma.PostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          aggregate: {
            args: Prisma.PostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePost>
          }
          groupBy: {
            args: Prisma.PostGroupByArgs<ExtArgs>
            result: $Utils.Optional<PostGroupByOutputType>[]
          }
          count: {
            args: Prisma.PostCountArgs<ExtArgs>
            result: $Utils.Optional<PostCountAggregateOutputType> | number
          }
        }
      }
      Account: {
        payload: Prisma.$AccountPayload<ExtArgs>
        fields: Prisma.AccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findFirst: {
            args: Prisma.AccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findMany: {
            args: Prisma.AccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          create: {
            args: Prisma.AccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          createMany: {
            args: Prisma.AccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          delete: {
            args: Prisma.AccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          update: {
            args: Prisma.AccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          deleteMany: {
            args: Prisma.AccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          upsert: {
            args: Prisma.AccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          aggregate: {
            args: Prisma.AccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount>
          }
          groupBy: {
            args: Prisma.AccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountCountArgs<ExtArgs>
            result: $Utils.Optional<AccountCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      VerificationToken: {
        payload: Prisma.$VerificationTokenPayload<ExtArgs>
        fields: Prisma.VerificationTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VerificationTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VerificationTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findFirst: {
            args: Prisma.VerificationTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VerificationTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findMany: {
            args: Prisma.VerificationTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          create: {
            args: Prisma.VerificationTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          createMany: {
            args: Prisma.VerificationTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VerificationTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          delete: {
            args: Prisma.VerificationTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          update: {
            args: Prisma.VerificationTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          deleteMany: {
            args: Prisma.VerificationTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VerificationTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VerificationTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          upsert: {
            args: Prisma.VerificationTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          aggregate: {
            args: Prisma.VerificationTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVerificationToken>
          }
          groupBy: {
            args: Prisma.VerificationTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.VerificationTokenCountArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    mstTeam?: MstTeamOmit
    mstUser?: MstUserOmit
    mstSpace?: MstSpaceOmit
    mstTask?: MstTaskOmit
    mstTaskAssignee?: MstTaskAssigneeOmit
    mstInt?: MstIntOmit
    post?: PostOmit
    account?: AccountOmit
    session?: SessionOmit
    user?: UserOmit
    verificationToken?: VerificationTokenOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type MstTeamCountOutputType
   */

  export type MstTeamCountOutputType = {
    users: number
    spaces: number
  }

  export type MstTeamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | MstTeamCountOutputTypeCountUsersArgs
    spaces?: boolean | MstTeamCountOutputTypeCountSpacesArgs
  }

  // Custom InputTypes
  /**
   * MstTeamCountOutputType without action
   */
  export type MstTeamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeamCountOutputType
     */
    select?: MstTeamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MstTeamCountOutputType without action
   */
  export type MstTeamCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstUserWhereInput
  }

  /**
   * MstTeamCountOutputType without action
   */
  export type MstTeamCountOutputTypeCountSpacesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstSpaceWhereInput
  }


  /**
   * Count Type MstUserCountOutputType
   */

  export type MstUserCountOutputType = {
    tasks: number
    ints: number
  }

  export type MstUserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tasks?: boolean | MstUserCountOutputTypeCountTasksArgs
    ints?: boolean | MstUserCountOutputTypeCountIntsArgs
  }

  // Custom InputTypes
  /**
   * MstUserCountOutputType without action
   */
  export type MstUserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUserCountOutputType
     */
    select?: MstUserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MstUserCountOutputType without action
   */
  export type MstUserCountOutputTypeCountTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstTaskWhereInput
  }

  /**
   * MstUserCountOutputType without action
   */
  export type MstUserCountOutputTypeCountIntsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstIntWhereInput
  }


  /**
   * Count Type MstSpaceCountOutputType
   */

  export type MstSpaceCountOutputType = {
    tasks: number
    ints: number
  }

  export type MstSpaceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tasks?: boolean | MstSpaceCountOutputTypeCountTasksArgs
    ints?: boolean | MstSpaceCountOutputTypeCountIntsArgs
  }

  // Custom InputTypes
  /**
   * MstSpaceCountOutputType without action
   */
  export type MstSpaceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpaceCountOutputType
     */
    select?: MstSpaceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MstSpaceCountOutputType without action
   */
  export type MstSpaceCountOutputTypeCountTasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstTaskWhereInput
  }

  /**
   * MstSpaceCountOutputType without action
   */
  export type MstSpaceCountOutputTypeCountIntsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstIntWhereInput
  }


  /**
   * Count Type MstTaskCountOutputType
   */

  export type MstTaskCountOutputType = {
    assignees: number
  }

  export type MstTaskCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignees?: boolean | MstTaskCountOutputTypeCountAssigneesArgs
  }

  // Custom InputTypes
  /**
   * MstTaskCountOutputType without action
   */
  export type MstTaskCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskCountOutputType
     */
    select?: MstTaskCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MstTaskCountOutputType without action
   */
  export type MstTaskCountOutputTypeCountAssigneesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstTaskAssigneeWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    accounts: number
    sessions: number
    posts: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | UserCountOutputTypeCountAccountsArgs
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    posts?: boolean | UserCountOutputTypeCountPostsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
  }


  /**
   * Models
   */

  /**
   * Model MstTeam
   */

  export type AggregateMstTeam = {
    _count: MstTeamCountAggregateOutputType | null
    _avg: MstTeamAvgAggregateOutputType | null
    _sum: MstTeamSumAggregateOutputType | null
    _min: MstTeamMinAggregateOutputType | null
    _max: MstTeamMaxAggregateOutputType | null
  }

  export type MstTeamAvgAggregateOutputType = {
    id: number | null
  }

  export type MstTeamSumAggregateOutputType = {
    id: number | null
  }

  export type MstTeamMinAggregateOutputType = {
    id: number | null
    teamName: string | null
    ownerName: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstTeamMaxAggregateOutputType = {
    id: number | null
    teamName: string | null
    ownerName: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstTeamCountAggregateOutputType = {
    id: number
    teamName: number
    ownerName: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MstTeamAvgAggregateInputType = {
    id?: true
  }

  export type MstTeamSumAggregateInputType = {
    id?: true
  }

  export type MstTeamMinAggregateInputType = {
    id?: true
    teamName?: true
    ownerName?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstTeamMaxAggregateInputType = {
    id?: true
    teamName?: true
    ownerName?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstTeamCountAggregateInputType = {
    id?: true
    teamName?: true
    ownerName?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MstTeamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstTeam to aggregate.
     */
    where?: MstTeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTeams to fetch.
     */
    orderBy?: MstTeamOrderByWithRelationInput | MstTeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MstTeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTeams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTeams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MstTeams
    **/
    _count?: true | MstTeamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MstTeamAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MstTeamSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MstTeamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MstTeamMaxAggregateInputType
  }

  export type GetMstTeamAggregateType<T extends MstTeamAggregateArgs> = {
        [P in keyof T & keyof AggregateMstTeam]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMstTeam[P]>
      : GetScalarType<T[P], AggregateMstTeam[P]>
  }




  export type MstTeamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstTeamWhereInput
    orderBy?: MstTeamOrderByWithAggregationInput | MstTeamOrderByWithAggregationInput[]
    by: MstTeamScalarFieldEnum[] | MstTeamScalarFieldEnum
    having?: MstTeamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MstTeamCountAggregateInputType | true
    _avg?: MstTeamAvgAggregateInputType
    _sum?: MstTeamSumAggregateInputType
    _min?: MstTeamMinAggregateInputType
    _max?: MstTeamMaxAggregateInputType
  }

  export type MstTeamGroupByOutputType = {
    id: number
    teamName: string
    ownerName: string | null
    createdAt: Date
    updatedAt: Date
    _count: MstTeamCountAggregateOutputType | null
    _avg: MstTeamAvgAggregateOutputType | null
    _sum: MstTeamSumAggregateOutputType | null
    _min: MstTeamMinAggregateOutputType | null
    _max: MstTeamMaxAggregateOutputType | null
  }

  type GetMstTeamGroupByPayload<T extends MstTeamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MstTeamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MstTeamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MstTeamGroupByOutputType[P]>
            : GetScalarType<T[P], MstTeamGroupByOutputType[P]>
        }
      >
    >


  export type MstTeamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamName?: boolean
    ownerName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    users?: boolean | MstTeam$usersArgs<ExtArgs>
    spaces?: boolean | MstTeam$spacesArgs<ExtArgs>
    _count?: boolean | MstTeamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstTeam"]>

  export type MstTeamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamName?: boolean
    ownerName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["mstTeam"]>

  export type MstTeamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    teamName?: boolean
    ownerName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["mstTeam"]>

  export type MstTeamSelectScalar = {
    id?: boolean
    teamName?: boolean
    ownerName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MstTeamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "teamName" | "ownerName" | "createdAt" | "updatedAt", ExtArgs["result"]["mstTeam"]>
  export type MstTeamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | MstTeam$usersArgs<ExtArgs>
    spaces?: boolean | MstTeam$spacesArgs<ExtArgs>
    _count?: boolean | MstTeamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MstTeamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MstTeamIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MstTeamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MstTeam"
    objects: {
      users: Prisma.$MstUserPayload<ExtArgs>[]
      spaces: Prisma.$MstSpacePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      teamName: string
      ownerName: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mstTeam"]>
    composites: {}
  }

  type MstTeamGetPayload<S extends boolean | null | undefined | MstTeamDefaultArgs> = $Result.GetResult<Prisma.$MstTeamPayload, S>

  type MstTeamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MstTeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MstTeamCountAggregateInputType | true
    }

  export interface MstTeamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MstTeam'], meta: { name: 'MstTeam' } }
    /**
     * Find zero or one MstTeam that matches the filter.
     * @param {MstTeamFindUniqueArgs} args - Arguments to find a MstTeam
     * @example
     * // Get one MstTeam
     * const mstTeam = await prisma.mstTeam.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MstTeamFindUniqueArgs>(args: SelectSubset<T, MstTeamFindUniqueArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MstTeam that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MstTeamFindUniqueOrThrowArgs} args - Arguments to find a MstTeam
     * @example
     * // Get one MstTeam
     * const mstTeam = await prisma.mstTeam.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MstTeamFindUniqueOrThrowArgs>(args: SelectSubset<T, MstTeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstTeam that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamFindFirstArgs} args - Arguments to find a MstTeam
     * @example
     * // Get one MstTeam
     * const mstTeam = await prisma.mstTeam.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MstTeamFindFirstArgs>(args?: SelectSubset<T, MstTeamFindFirstArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstTeam that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamFindFirstOrThrowArgs} args - Arguments to find a MstTeam
     * @example
     * // Get one MstTeam
     * const mstTeam = await prisma.mstTeam.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MstTeamFindFirstOrThrowArgs>(args?: SelectSubset<T, MstTeamFindFirstOrThrowArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MstTeams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MstTeams
     * const mstTeams = await prisma.mstTeam.findMany()
     * 
     * // Get first 10 MstTeams
     * const mstTeams = await prisma.mstTeam.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mstTeamWithIdOnly = await prisma.mstTeam.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MstTeamFindManyArgs>(args?: SelectSubset<T, MstTeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MstTeam.
     * @param {MstTeamCreateArgs} args - Arguments to create a MstTeam.
     * @example
     * // Create one MstTeam
     * const MstTeam = await prisma.mstTeam.create({
     *   data: {
     *     // ... data to create a MstTeam
     *   }
     * })
     * 
     */
    create<T extends MstTeamCreateArgs>(args: SelectSubset<T, MstTeamCreateArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MstTeams.
     * @param {MstTeamCreateManyArgs} args - Arguments to create many MstTeams.
     * @example
     * // Create many MstTeams
     * const mstTeam = await prisma.mstTeam.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MstTeamCreateManyArgs>(args?: SelectSubset<T, MstTeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MstTeams and returns the data saved in the database.
     * @param {MstTeamCreateManyAndReturnArgs} args - Arguments to create many MstTeams.
     * @example
     * // Create many MstTeams
     * const mstTeam = await prisma.mstTeam.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MstTeams and only return the `id`
     * const mstTeamWithIdOnly = await prisma.mstTeam.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MstTeamCreateManyAndReturnArgs>(args?: SelectSubset<T, MstTeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MstTeam.
     * @param {MstTeamDeleteArgs} args - Arguments to delete one MstTeam.
     * @example
     * // Delete one MstTeam
     * const MstTeam = await prisma.mstTeam.delete({
     *   where: {
     *     // ... filter to delete one MstTeam
     *   }
     * })
     * 
     */
    delete<T extends MstTeamDeleteArgs>(args: SelectSubset<T, MstTeamDeleteArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MstTeam.
     * @param {MstTeamUpdateArgs} args - Arguments to update one MstTeam.
     * @example
     * // Update one MstTeam
     * const mstTeam = await prisma.mstTeam.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MstTeamUpdateArgs>(args: SelectSubset<T, MstTeamUpdateArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MstTeams.
     * @param {MstTeamDeleteManyArgs} args - Arguments to filter MstTeams to delete.
     * @example
     * // Delete a few MstTeams
     * const { count } = await prisma.mstTeam.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MstTeamDeleteManyArgs>(args?: SelectSubset<T, MstTeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstTeams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MstTeams
     * const mstTeam = await prisma.mstTeam.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MstTeamUpdateManyArgs>(args: SelectSubset<T, MstTeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstTeams and returns the data updated in the database.
     * @param {MstTeamUpdateManyAndReturnArgs} args - Arguments to update many MstTeams.
     * @example
     * // Update many MstTeams
     * const mstTeam = await prisma.mstTeam.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MstTeams and only return the `id`
     * const mstTeamWithIdOnly = await prisma.mstTeam.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MstTeamUpdateManyAndReturnArgs>(args: SelectSubset<T, MstTeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MstTeam.
     * @param {MstTeamUpsertArgs} args - Arguments to update or create a MstTeam.
     * @example
     * // Update or create a MstTeam
     * const mstTeam = await prisma.mstTeam.upsert({
     *   create: {
     *     // ... data to create a MstTeam
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MstTeam we want to update
     *   }
     * })
     */
    upsert<T extends MstTeamUpsertArgs>(args: SelectSubset<T, MstTeamUpsertArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MstTeams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamCountArgs} args - Arguments to filter MstTeams to count.
     * @example
     * // Count the number of MstTeams
     * const count = await prisma.mstTeam.count({
     *   where: {
     *     // ... the filter for the MstTeams we want to count
     *   }
     * })
    **/
    count<T extends MstTeamCountArgs>(
      args?: Subset<T, MstTeamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MstTeamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MstTeam.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MstTeamAggregateArgs>(args: Subset<T, MstTeamAggregateArgs>): Prisma.PrismaPromise<GetMstTeamAggregateType<T>>

    /**
     * Group by MstTeam.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTeamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MstTeamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MstTeamGroupByArgs['orderBy'] }
        : { orderBy?: MstTeamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MstTeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMstTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MstTeam model
   */
  readonly fields: MstTeamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MstTeam.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MstTeamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends MstTeam$usersArgs<ExtArgs> = {}>(args?: Subset<T, MstTeam$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    spaces<T extends MstTeam$spacesArgs<ExtArgs> = {}>(args?: Subset<T, MstTeam$spacesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MstTeam model
   */
  interface MstTeamFieldRefs {
    readonly id: FieldRef<"MstTeam", 'Int'>
    readonly teamName: FieldRef<"MstTeam", 'String'>
    readonly ownerName: FieldRef<"MstTeam", 'String'>
    readonly createdAt: FieldRef<"MstTeam", 'DateTime'>
    readonly updatedAt: FieldRef<"MstTeam", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MstTeam findUnique
   */
  export type MstTeamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * Filter, which MstTeam to fetch.
     */
    where: MstTeamWhereUniqueInput
  }

  /**
   * MstTeam findUniqueOrThrow
   */
  export type MstTeamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * Filter, which MstTeam to fetch.
     */
    where: MstTeamWhereUniqueInput
  }

  /**
   * MstTeam findFirst
   */
  export type MstTeamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * Filter, which MstTeam to fetch.
     */
    where?: MstTeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTeams to fetch.
     */
    orderBy?: MstTeamOrderByWithRelationInput | MstTeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstTeams.
     */
    cursor?: MstTeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTeams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTeams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstTeams.
     */
    distinct?: MstTeamScalarFieldEnum | MstTeamScalarFieldEnum[]
  }

  /**
   * MstTeam findFirstOrThrow
   */
  export type MstTeamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * Filter, which MstTeam to fetch.
     */
    where?: MstTeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTeams to fetch.
     */
    orderBy?: MstTeamOrderByWithRelationInput | MstTeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstTeams.
     */
    cursor?: MstTeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTeams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTeams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstTeams.
     */
    distinct?: MstTeamScalarFieldEnum | MstTeamScalarFieldEnum[]
  }

  /**
   * MstTeam findMany
   */
  export type MstTeamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * Filter, which MstTeams to fetch.
     */
    where?: MstTeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTeams to fetch.
     */
    orderBy?: MstTeamOrderByWithRelationInput | MstTeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MstTeams.
     */
    cursor?: MstTeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTeams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTeams.
     */
    skip?: number
    distinct?: MstTeamScalarFieldEnum | MstTeamScalarFieldEnum[]
  }

  /**
   * MstTeam create
   */
  export type MstTeamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * The data needed to create a MstTeam.
     */
    data: XOR<MstTeamCreateInput, MstTeamUncheckedCreateInput>
  }

  /**
   * MstTeam createMany
   */
  export type MstTeamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MstTeams.
     */
    data: MstTeamCreateManyInput | MstTeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstTeam createManyAndReturn
   */
  export type MstTeamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * The data used to create many MstTeams.
     */
    data: MstTeamCreateManyInput | MstTeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstTeam update
   */
  export type MstTeamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * The data needed to update a MstTeam.
     */
    data: XOR<MstTeamUpdateInput, MstTeamUncheckedUpdateInput>
    /**
     * Choose, which MstTeam to update.
     */
    where: MstTeamWhereUniqueInput
  }

  /**
   * MstTeam updateMany
   */
  export type MstTeamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MstTeams.
     */
    data: XOR<MstTeamUpdateManyMutationInput, MstTeamUncheckedUpdateManyInput>
    /**
     * Filter which MstTeams to update
     */
    where?: MstTeamWhereInput
    /**
     * Limit how many MstTeams to update.
     */
    limit?: number
  }

  /**
   * MstTeam updateManyAndReturn
   */
  export type MstTeamUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * The data used to update MstTeams.
     */
    data: XOR<MstTeamUpdateManyMutationInput, MstTeamUncheckedUpdateManyInput>
    /**
     * Filter which MstTeams to update
     */
    where?: MstTeamWhereInput
    /**
     * Limit how many MstTeams to update.
     */
    limit?: number
  }

  /**
   * MstTeam upsert
   */
  export type MstTeamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * The filter to search for the MstTeam to update in case it exists.
     */
    where: MstTeamWhereUniqueInput
    /**
     * In case the MstTeam found by the `where` argument doesn't exist, create a new MstTeam with this data.
     */
    create: XOR<MstTeamCreateInput, MstTeamUncheckedCreateInput>
    /**
     * In case the MstTeam was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MstTeamUpdateInput, MstTeamUncheckedUpdateInput>
  }

  /**
   * MstTeam delete
   */
  export type MstTeamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    /**
     * Filter which MstTeam to delete.
     */
    where: MstTeamWhereUniqueInput
  }

  /**
   * MstTeam deleteMany
   */
  export type MstTeamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstTeams to delete
     */
    where?: MstTeamWhereInput
    /**
     * Limit how many MstTeams to delete.
     */
    limit?: number
  }

  /**
   * MstTeam.users
   */
  export type MstTeam$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    where?: MstUserWhereInput
    orderBy?: MstUserOrderByWithRelationInput | MstUserOrderByWithRelationInput[]
    cursor?: MstUserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstUserScalarFieldEnum | MstUserScalarFieldEnum[]
  }

  /**
   * MstTeam.spaces
   */
  export type MstTeam$spacesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    where?: MstSpaceWhereInput
    orderBy?: MstSpaceOrderByWithRelationInput | MstSpaceOrderByWithRelationInput[]
    cursor?: MstSpaceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstSpaceScalarFieldEnum | MstSpaceScalarFieldEnum[]
  }

  /**
   * MstTeam without action
   */
  export type MstTeamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
  }


  /**
   * Model MstUser
   */

  export type AggregateMstUser = {
    _count: MstUserCountAggregateOutputType | null
    _avg: MstUserAvgAggregateOutputType | null
    _sum: MstUserSumAggregateOutputType | null
    _min: MstUserMinAggregateOutputType | null
    _max: MstUserMaxAggregateOutputType | null
  }

  export type MstUserAvgAggregateOutputType = {
    mstTeamId: number | null
  }

  export type MstUserSumAggregateOutputType = {
    mstTeamId: number | null
  }

  export type MstUserMinAggregateOutputType = {
    id: string | null
    name: string | null
    role: string | null
    company: string | null
    status: string | null
    profilePictureUrl: string | null
    mstTeamId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstUserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    role: string | null
    company: string | null
    status: string | null
    profilePictureUrl: string | null
    mstTeamId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstUserCountAggregateOutputType = {
    id: number
    name: number
    role: number
    company: number
    status: number
    profilePictureUrl: number
    mstTeamId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MstUserAvgAggregateInputType = {
    mstTeamId?: true
  }

  export type MstUserSumAggregateInputType = {
    mstTeamId?: true
  }

  export type MstUserMinAggregateInputType = {
    id?: true
    name?: true
    role?: true
    company?: true
    status?: true
    profilePictureUrl?: true
    mstTeamId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstUserMaxAggregateInputType = {
    id?: true
    name?: true
    role?: true
    company?: true
    status?: true
    profilePictureUrl?: true
    mstTeamId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstUserCountAggregateInputType = {
    id?: true
    name?: true
    role?: true
    company?: true
    status?: true
    profilePictureUrl?: true
    mstTeamId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MstUserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstUser to aggregate.
     */
    where?: MstUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstUsers to fetch.
     */
    orderBy?: MstUserOrderByWithRelationInput | MstUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MstUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MstUsers
    **/
    _count?: true | MstUserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MstUserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MstUserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MstUserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MstUserMaxAggregateInputType
  }

  export type GetMstUserAggregateType<T extends MstUserAggregateArgs> = {
        [P in keyof T & keyof AggregateMstUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMstUser[P]>
      : GetScalarType<T[P], AggregateMstUser[P]>
  }




  export type MstUserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstUserWhereInput
    orderBy?: MstUserOrderByWithAggregationInput | MstUserOrderByWithAggregationInput[]
    by: MstUserScalarFieldEnum[] | MstUserScalarFieldEnum
    having?: MstUserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MstUserCountAggregateInputType | true
    _avg?: MstUserAvgAggregateInputType
    _sum?: MstUserSumAggregateInputType
    _min?: MstUserMinAggregateInputType
    _max?: MstUserMaxAggregateInputType
  }

  export type MstUserGroupByOutputType = {
    id: string
    name: string
    role: string | null
    company: string | null
    status: string
    profilePictureUrl: string | null
    mstTeamId: number | null
    createdAt: Date
    updatedAt: Date
    _count: MstUserCountAggregateOutputType | null
    _avg: MstUserAvgAggregateOutputType | null
    _sum: MstUserSumAggregateOutputType | null
    _min: MstUserMinAggregateOutputType | null
    _max: MstUserMaxAggregateOutputType | null
  }

  type GetMstUserGroupByPayload<T extends MstUserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MstUserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MstUserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MstUserGroupByOutputType[P]>
            : GetScalarType<T[P], MstUserGroupByOutputType[P]>
        }
      >
    >


  export type MstUserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    role?: boolean
    company?: boolean
    status?: boolean
    profilePictureUrl?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mstTeam?: boolean | MstUser$mstTeamArgs<ExtArgs>
    linkedAuthUser?: boolean | MstUser$linkedAuthUserArgs<ExtArgs>
    tasks?: boolean | MstUser$tasksArgs<ExtArgs>
    ints?: boolean | MstUser$intsArgs<ExtArgs>
    _count?: boolean | MstUserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstUser"]>

  export type MstUserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    role?: boolean
    company?: boolean
    status?: boolean
    profilePictureUrl?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mstTeam?: boolean | MstUser$mstTeamArgs<ExtArgs>
  }, ExtArgs["result"]["mstUser"]>

  export type MstUserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    role?: boolean
    company?: boolean
    status?: boolean
    profilePictureUrl?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mstTeam?: boolean | MstUser$mstTeamArgs<ExtArgs>
  }, ExtArgs["result"]["mstUser"]>

  export type MstUserSelectScalar = {
    id?: boolean
    name?: boolean
    role?: boolean
    company?: boolean
    status?: boolean
    profilePictureUrl?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MstUserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "role" | "company" | "status" | "profilePictureUrl" | "mstTeamId" | "createdAt" | "updatedAt", ExtArgs["result"]["mstUser"]>
  export type MstUserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstTeam?: boolean | MstUser$mstTeamArgs<ExtArgs>
    linkedAuthUser?: boolean | MstUser$linkedAuthUserArgs<ExtArgs>
    tasks?: boolean | MstUser$tasksArgs<ExtArgs>
    ints?: boolean | MstUser$intsArgs<ExtArgs>
    _count?: boolean | MstUserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MstUserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstTeam?: boolean | MstUser$mstTeamArgs<ExtArgs>
  }
  export type MstUserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstTeam?: boolean | MstUser$mstTeamArgs<ExtArgs>
  }

  export type $MstUserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MstUser"
    objects: {
      mstTeam: Prisma.$MstTeamPayload<ExtArgs> | null
      /**
       * NextAuth user ที่ผูกกับรายการ MST_USER นี้ (อย่างมากหนึ่งบัญชี)
       */
      linkedAuthUser: Prisma.$UserPayload<ExtArgs> | null
      tasks: Prisma.$MstTaskPayload<ExtArgs>[]
      ints: Prisma.$MstIntPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      role: string | null
      company: string | null
      status: string
      /**
       * URL รูปโปรไฟล์จาก ClickUp (เช่น user.profile_picture)
       */
      profilePictureUrl: string | null
      mstTeamId: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mstUser"]>
    composites: {}
  }

  type MstUserGetPayload<S extends boolean | null | undefined | MstUserDefaultArgs> = $Result.GetResult<Prisma.$MstUserPayload, S>

  type MstUserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MstUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MstUserCountAggregateInputType | true
    }

  export interface MstUserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MstUser'], meta: { name: 'MstUser' } }
    /**
     * Find zero or one MstUser that matches the filter.
     * @param {MstUserFindUniqueArgs} args - Arguments to find a MstUser
     * @example
     * // Get one MstUser
     * const mstUser = await prisma.mstUser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MstUserFindUniqueArgs>(args: SelectSubset<T, MstUserFindUniqueArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MstUser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MstUserFindUniqueOrThrowArgs} args - Arguments to find a MstUser
     * @example
     * // Get one MstUser
     * const mstUser = await prisma.mstUser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MstUserFindUniqueOrThrowArgs>(args: SelectSubset<T, MstUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstUser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserFindFirstArgs} args - Arguments to find a MstUser
     * @example
     * // Get one MstUser
     * const mstUser = await prisma.mstUser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MstUserFindFirstArgs>(args?: SelectSubset<T, MstUserFindFirstArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstUser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserFindFirstOrThrowArgs} args - Arguments to find a MstUser
     * @example
     * // Get one MstUser
     * const mstUser = await prisma.mstUser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MstUserFindFirstOrThrowArgs>(args?: SelectSubset<T, MstUserFindFirstOrThrowArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MstUsers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MstUsers
     * const mstUsers = await prisma.mstUser.findMany()
     * 
     * // Get first 10 MstUsers
     * const mstUsers = await prisma.mstUser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mstUserWithIdOnly = await prisma.mstUser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MstUserFindManyArgs>(args?: SelectSubset<T, MstUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MstUser.
     * @param {MstUserCreateArgs} args - Arguments to create a MstUser.
     * @example
     * // Create one MstUser
     * const MstUser = await prisma.mstUser.create({
     *   data: {
     *     // ... data to create a MstUser
     *   }
     * })
     * 
     */
    create<T extends MstUserCreateArgs>(args: SelectSubset<T, MstUserCreateArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MstUsers.
     * @param {MstUserCreateManyArgs} args - Arguments to create many MstUsers.
     * @example
     * // Create many MstUsers
     * const mstUser = await prisma.mstUser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MstUserCreateManyArgs>(args?: SelectSubset<T, MstUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MstUsers and returns the data saved in the database.
     * @param {MstUserCreateManyAndReturnArgs} args - Arguments to create many MstUsers.
     * @example
     * // Create many MstUsers
     * const mstUser = await prisma.mstUser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MstUsers and only return the `id`
     * const mstUserWithIdOnly = await prisma.mstUser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MstUserCreateManyAndReturnArgs>(args?: SelectSubset<T, MstUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MstUser.
     * @param {MstUserDeleteArgs} args - Arguments to delete one MstUser.
     * @example
     * // Delete one MstUser
     * const MstUser = await prisma.mstUser.delete({
     *   where: {
     *     // ... filter to delete one MstUser
     *   }
     * })
     * 
     */
    delete<T extends MstUserDeleteArgs>(args: SelectSubset<T, MstUserDeleteArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MstUser.
     * @param {MstUserUpdateArgs} args - Arguments to update one MstUser.
     * @example
     * // Update one MstUser
     * const mstUser = await prisma.mstUser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MstUserUpdateArgs>(args: SelectSubset<T, MstUserUpdateArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MstUsers.
     * @param {MstUserDeleteManyArgs} args - Arguments to filter MstUsers to delete.
     * @example
     * // Delete a few MstUsers
     * const { count } = await prisma.mstUser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MstUserDeleteManyArgs>(args?: SelectSubset<T, MstUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MstUsers
     * const mstUser = await prisma.mstUser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MstUserUpdateManyArgs>(args: SelectSubset<T, MstUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstUsers and returns the data updated in the database.
     * @param {MstUserUpdateManyAndReturnArgs} args - Arguments to update many MstUsers.
     * @example
     * // Update many MstUsers
     * const mstUser = await prisma.mstUser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MstUsers and only return the `id`
     * const mstUserWithIdOnly = await prisma.mstUser.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MstUserUpdateManyAndReturnArgs>(args: SelectSubset<T, MstUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MstUser.
     * @param {MstUserUpsertArgs} args - Arguments to update or create a MstUser.
     * @example
     * // Update or create a MstUser
     * const mstUser = await prisma.mstUser.upsert({
     *   create: {
     *     // ... data to create a MstUser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MstUser we want to update
     *   }
     * })
     */
    upsert<T extends MstUserUpsertArgs>(args: SelectSubset<T, MstUserUpsertArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MstUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserCountArgs} args - Arguments to filter MstUsers to count.
     * @example
     * // Count the number of MstUsers
     * const count = await prisma.mstUser.count({
     *   where: {
     *     // ... the filter for the MstUsers we want to count
     *   }
     * })
    **/
    count<T extends MstUserCountArgs>(
      args?: Subset<T, MstUserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MstUserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MstUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MstUserAggregateArgs>(args: Subset<T, MstUserAggregateArgs>): Prisma.PrismaPromise<GetMstUserAggregateType<T>>

    /**
     * Group by MstUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstUserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MstUserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MstUserGroupByArgs['orderBy'] }
        : { orderBy?: MstUserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MstUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMstUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MstUser model
   */
  readonly fields: MstUserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MstUser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MstUserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mstTeam<T extends MstUser$mstTeamArgs<ExtArgs> = {}>(args?: Subset<T, MstUser$mstTeamArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    linkedAuthUser<T extends MstUser$linkedAuthUserArgs<ExtArgs> = {}>(args?: Subset<T, MstUser$linkedAuthUserArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tasks<T extends MstUser$tasksArgs<ExtArgs> = {}>(args?: Subset<T, MstUser$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ints<T extends MstUser$intsArgs<ExtArgs> = {}>(args?: Subset<T, MstUser$intsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MstUser model
   */
  interface MstUserFieldRefs {
    readonly id: FieldRef<"MstUser", 'String'>
    readonly name: FieldRef<"MstUser", 'String'>
    readonly role: FieldRef<"MstUser", 'String'>
    readonly company: FieldRef<"MstUser", 'String'>
    readonly status: FieldRef<"MstUser", 'String'>
    readonly profilePictureUrl: FieldRef<"MstUser", 'String'>
    readonly mstTeamId: FieldRef<"MstUser", 'Int'>
    readonly createdAt: FieldRef<"MstUser", 'DateTime'>
    readonly updatedAt: FieldRef<"MstUser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MstUser findUnique
   */
  export type MstUserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * Filter, which MstUser to fetch.
     */
    where: MstUserWhereUniqueInput
  }

  /**
   * MstUser findUniqueOrThrow
   */
  export type MstUserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * Filter, which MstUser to fetch.
     */
    where: MstUserWhereUniqueInput
  }

  /**
   * MstUser findFirst
   */
  export type MstUserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * Filter, which MstUser to fetch.
     */
    where?: MstUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstUsers to fetch.
     */
    orderBy?: MstUserOrderByWithRelationInput | MstUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstUsers.
     */
    cursor?: MstUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstUsers.
     */
    distinct?: MstUserScalarFieldEnum | MstUserScalarFieldEnum[]
  }

  /**
   * MstUser findFirstOrThrow
   */
  export type MstUserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * Filter, which MstUser to fetch.
     */
    where?: MstUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstUsers to fetch.
     */
    orderBy?: MstUserOrderByWithRelationInput | MstUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstUsers.
     */
    cursor?: MstUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstUsers.
     */
    distinct?: MstUserScalarFieldEnum | MstUserScalarFieldEnum[]
  }

  /**
   * MstUser findMany
   */
  export type MstUserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * Filter, which MstUsers to fetch.
     */
    where?: MstUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstUsers to fetch.
     */
    orderBy?: MstUserOrderByWithRelationInput | MstUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MstUsers.
     */
    cursor?: MstUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstUsers.
     */
    skip?: number
    distinct?: MstUserScalarFieldEnum | MstUserScalarFieldEnum[]
  }

  /**
   * MstUser create
   */
  export type MstUserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * The data needed to create a MstUser.
     */
    data: XOR<MstUserCreateInput, MstUserUncheckedCreateInput>
  }

  /**
   * MstUser createMany
   */
  export type MstUserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MstUsers.
     */
    data: MstUserCreateManyInput | MstUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstUser createManyAndReturn
   */
  export type MstUserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * The data used to create many MstUsers.
     */
    data: MstUserCreateManyInput | MstUserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstUser update
   */
  export type MstUserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * The data needed to update a MstUser.
     */
    data: XOR<MstUserUpdateInput, MstUserUncheckedUpdateInput>
    /**
     * Choose, which MstUser to update.
     */
    where: MstUserWhereUniqueInput
  }

  /**
   * MstUser updateMany
   */
  export type MstUserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MstUsers.
     */
    data: XOR<MstUserUpdateManyMutationInput, MstUserUncheckedUpdateManyInput>
    /**
     * Filter which MstUsers to update
     */
    where?: MstUserWhereInput
    /**
     * Limit how many MstUsers to update.
     */
    limit?: number
  }

  /**
   * MstUser updateManyAndReturn
   */
  export type MstUserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * The data used to update MstUsers.
     */
    data: XOR<MstUserUpdateManyMutationInput, MstUserUncheckedUpdateManyInput>
    /**
     * Filter which MstUsers to update
     */
    where?: MstUserWhereInput
    /**
     * Limit how many MstUsers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstUser upsert
   */
  export type MstUserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * The filter to search for the MstUser to update in case it exists.
     */
    where: MstUserWhereUniqueInput
    /**
     * In case the MstUser found by the `where` argument doesn't exist, create a new MstUser with this data.
     */
    create: XOR<MstUserCreateInput, MstUserUncheckedCreateInput>
    /**
     * In case the MstUser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MstUserUpdateInput, MstUserUncheckedUpdateInput>
  }

  /**
   * MstUser delete
   */
  export type MstUserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    /**
     * Filter which MstUser to delete.
     */
    where: MstUserWhereUniqueInput
  }

  /**
   * MstUser deleteMany
   */
  export type MstUserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstUsers to delete
     */
    where?: MstUserWhereInput
    /**
     * Limit how many MstUsers to delete.
     */
    limit?: number
  }

  /**
   * MstUser.mstTeam
   */
  export type MstUser$mstTeamArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    where?: MstTeamWhereInput
  }

  /**
   * MstUser.linkedAuthUser
   */
  export type MstUser$linkedAuthUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * MstUser.tasks
   */
  export type MstUser$tasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    where?: MstTaskWhereInput
    orderBy?: MstTaskOrderByWithRelationInput | MstTaskOrderByWithRelationInput[]
    cursor?: MstTaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstTaskScalarFieldEnum | MstTaskScalarFieldEnum[]
  }

  /**
   * MstUser.ints
   */
  export type MstUser$intsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    where?: MstIntWhereInput
    orderBy?: MstIntOrderByWithRelationInput | MstIntOrderByWithRelationInput[]
    cursor?: MstIntWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstIntScalarFieldEnum | MstIntScalarFieldEnum[]
  }

  /**
   * MstUser without action
   */
  export type MstUserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
  }


  /**
   * Model MstSpace
   */

  export type AggregateMstSpace = {
    _count: MstSpaceCountAggregateOutputType | null
    _avg: MstSpaceAvgAggregateOutputType | null
    _sum: MstSpaceSumAggregateOutputType | null
    _min: MstSpaceMinAggregateOutputType | null
    _max: MstSpaceMaxAggregateOutputType | null
  }

  export type MstSpaceAvgAggregateOutputType = {
    mstTeamId: number | null
  }

  export type MstSpaceSumAggregateOutputType = {
    mstTeamId: number | null
  }

  export type MstSpaceMinAggregateOutputType = {
    id: string | null
    name: string | null
    key: string | null
    owner: string | null
    status: string | null
    mstTeamId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstSpaceMaxAggregateOutputType = {
    id: string | null
    name: string | null
    key: string | null
    owner: string | null
    status: string | null
    mstTeamId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstSpaceCountAggregateOutputType = {
    id: number
    name: number
    key: number
    owner: number
    status: number
    mstTeamId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MstSpaceAvgAggregateInputType = {
    mstTeamId?: true
  }

  export type MstSpaceSumAggregateInputType = {
    mstTeamId?: true
  }

  export type MstSpaceMinAggregateInputType = {
    id?: true
    name?: true
    key?: true
    owner?: true
    status?: true
    mstTeamId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstSpaceMaxAggregateInputType = {
    id?: true
    name?: true
    key?: true
    owner?: true
    status?: true
    mstTeamId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstSpaceCountAggregateInputType = {
    id?: true
    name?: true
    key?: true
    owner?: true
    status?: true
    mstTeamId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MstSpaceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstSpace to aggregate.
     */
    where?: MstSpaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstSpaces to fetch.
     */
    orderBy?: MstSpaceOrderByWithRelationInput | MstSpaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MstSpaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstSpaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstSpaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MstSpaces
    **/
    _count?: true | MstSpaceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MstSpaceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MstSpaceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MstSpaceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MstSpaceMaxAggregateInputType
  }

  export type GetMstSpaceAggregateType<T extends MstSpaceAggregateArgs> = {
        [P in keyof T & keyof AggregateMstSpace]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMstSpace[P]>
      : GetScalarType<T[P], AggregateMstSpace[P]>
  }




  export type MstSpaceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstSpaceWhereInput
    orderBy?: MstSpaceOrderByWithAggregationInput | MstSpaceOrderByWithAggregationInput[]
    by: MstSpaceScalarFieldEnum[] | MstSpaceScalarFieldEnum
    having?: MstSpaceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MstSpaceCountAggregateInputType | true
    _avg?: MstSpaceAvgAggregateInputType
    _sum?: MstSpaceSumAggregateInputType
    _min?: MstSpaceMinAggregateInputType
    _max?: MstSpaceMaxAggregateInputType
  }

  export type MstSpaceGroupByOutputType = {
    id: string
    name: string
    key: string | null
    owner: string | null
    status: string
    mstTeamId: number | null
    createdAt: Date
    updatedAt: Date
    _count: MstSpaceCountAggregateOutputType | null
    _avg: MstSpaceAvgAggregateOutputType | null
    _sum: MstSpaceSumAggregateOutputType | null
    _min: MstSpaceMinAggregateOutputType | null
    _max: MstSpaceMaxAggregateOutputType | null
  }

  type GetMstSpaceGroupByPayload<T extends MstSpaceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MstSpaceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MstSpaceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MstSpaceGroupByOutputType[P]>
            : GetScalarType<T[P], MstSpaceGroupByOutputType[P]>
        }
      >
    >


  export type MstSpaceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    key?: boolean
    owner?: boolean
    status?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mstTeam?: boolean | MstSpace$mstTeamArgs<ExtArgs>
    tasks?: boolean | MstSpace$tasksArgs<ExtArgs>
    ints?: boolean | MstSpace$intsArgs<ExtArgs>
    _count?: boolean | MstSpaceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstSpace"]>

  export type MstSpaceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    key?: boolean
    owner?: boolean
    status?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mstTeam?: boolean | MstSpace$mstTeamArgs<ExtArgs>
  }, ExtArgs["result"]["mstSpace"]>

  export type MstSpaceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    key?: boolean
    owner?: boolean
    status?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mstTeam?: boolean | MstSpace$mstTeamArgs<ExtArgs>
  }, ExtArgs["result"]["mstSpace"]>

  export type MstSpaceSelectScalar = {
    id?: boolean
    name?: boolean
    key?: boolean
    owner?: boolean
    status?: boolean
    mstTeamId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MstSpaceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "key" | "owner" | "status" | "mstTeamId" | "createdAt" | "updatedAt", ExtArgs["result"]["mstSpace"]>
  export type MstSpaceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstTeam?: boolean | MstSpace$mstTeamArgs<ExtArgs>
    tasks?: boolean | MstSpace$tasksArgs<ExtArgs>
    ints?: boolean | MstSpace$intsArgs<ExtArgs>
    _count?: boolean | MstSpaceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MstSpaceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstTeam?: boolean | MstSpace$mstTeamArgs<ExtArgs>
  }
  export type MstSpaceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstTeam?: boolean | MstSpace$mstTeamArgs<ExtArgs>
  }

  export type $MstSpacePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MstSpace"
    objects: {
      mstTeam: Prisma.$MstTeamPayload<ExtArgs> | null
      tasks: Prisma.$MstTaskPayload<ExtArgs>[]
      ints: Prisma.$MstIntPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      key: string | null
      owner: string | null
      status: string
      mstTeamId: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mstSpace"]>
    composites: {}
  }

  type MstSpaceGetPayload<S extends boolean | null | undefined | MstSpaceDefaultArgs> = $Result.GetResult<Prisma.$MstSpacePayload, S>

  type MstSpaceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MstSpaceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MstSpaceCountAggregateInputType | true
    }

  export interface MstSpaceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MstSpace'], meta: { name: 'MstSpace' } }
    /**
     * Find zero or one MstSpace that matches the filter.
     * @param {MstSpaceFindUniqueArgs} args - Arguments to find a MstSpace
     * @example
     * // Get one MstSpace
     * const mstSpace = await prisma.mstSpace.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MstSpaceFindUniqueArgs>(args: SelectSubset<T, MstSpaceFindUniqueArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MstSpace that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MstSpaceFindUniqueOrThrowArgs} args - Arguments to find a MstSpace
     * @example
     * // Get one MstSpace
     * const mstSpace = await prisma.mstSpace.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MstSpaceFindUniqueOrThrowArgs>(args: SelectSubset<T, MstSpaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstSpace that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceFindFirstArgs} args - Arguments to find a MstSpace
     * @example
     * // Get one MstSpace
     * const mstSpace = await prisma.mstSpace.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MstSpaceFindFirstArgs>(args?: SelectSubset<T, MstSpaceFindFirstArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstSpace that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceFindFirstOrThrowArgs} args - Arguments to find a MstSpace
     * @example
     * // Get one MstSpace
     * const mstSpace = await prisma.mstSpace.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MstSpaceFindFirstOrThrowArgs>(args?: SelectSubset<T, MstSpaceFindFirstOrThrowArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MstSpaces that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MstSpaces
     * const mstSpaces = await prisma.mstSpace.findMany()
     * 
     * // Get first 10 MstSpaces
     * const mstSpaces = await prisma.mstSpace.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mstSpaceWithIdOnly = await prisma.mstSpace.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MstSpaceFindManyArgs>(args?: SelectSubset<T, MstSpaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MstSpace.
     * @param {MstSpaceCreateArgs} args - Arguments to create a MstSpace.
     * @example
     * // Create one MstSpace
     * const MstSpace = await prisma.mstSpace.create({
     *   data: {
     *     // ... data to create a MstSpace
     *   }
     * })
     * 
     */
    create<T extends MstSpaceCreateArgs>(args: SelectSubset<T, MstSpaceCreateArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MstSpaces.
     * @param {MstSpaceCreateManyArgs} args - Arguments to create many MstSpaces.
     * @example
     * // Create many MstSpaces
     * const mstSpace = await prisma.mstSpace.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MstSpaceCreateManyArgs>(args?: SelectSubset<T, MstSpaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MstSpaces and returns the data saved in the database.
     * @param {MstSpaceCreateManyAndReturnArgs} args - Arguments to create many MstSpaces.
     * @example
     * // Create many MstSpaces
     * const mstSpace = await prisma.mstSpace.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MstSpaces and only return the `id`
     * const mstSpaceWithIdOnly = await prisma.mstSpace.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MstSpaceCreateManyAndReturnArgs>(args?: SelectSubset<T, MstSpaceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MstSpace.
     * @param {MstSpaceDeleteArgs} args - Arguments to delete one MstSpace.
     * @example
     * // Delete one MstSpace
     * const MstSpace = await prisma.mstSpace.delete({
     *   where: {
     *     // ... filter to delete one MstSpace
     *   }
     * })
     * 
     */
    delete<T extends MstSpaceDeleteArgs>(args: SelectSubset<T, MstSpaceDeleteArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MstSpace.
     * @param {MstSpaceUpdateArgs} args - Arguments to update one MstSpace.
     * @example
     * // Update one MstSpace
     * const mstSpace = await prisma.mstSpace.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MstSpaceUpdateArgs>(args: SelectSubset<T, MstSpaceUpdateArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MstSpaces.
     * @param {MstSpaceDeleteManyArgs} args - Arguments to filter MstSpaces to delete.
     * @example
     * // Delete a few MstSpaces
     * const { count } = await prisma.mstSpace.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MstSpaceDeleteManyArgs>(args?: SelectSubset<T, MstSpaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstSpaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MstSpaces
     * const mstSpace = await prisma.mstSpace.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MstSpaceUpdateManyArgs>(args: SelectSubset<T, MstSpaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstSpaces and returns the data updated in the database.
     * @param {MstSpaceUpdateManyAndReturnArgs} args - Arguments to update many MstSpaces.
     * @example
     * // Update many MstSpaces
     * const mstSpace = await prisma.mstSpace.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MstSpaces and only return the `id`
     * const mstSpaceWithIdOnly = await prisma.mstSpace.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MstSpaceUpdateManyAndReturnArgs>(args: SelectSubset<T, MstSpaceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MstSpace.
     * @param {MstSpaceUpsertArgs} args - Arguments to update or create a MstSpace.
     * @example
     * // Update or create a MstSpace
     * const mstSpace = await prisma.mstSpace.upsert({
     *   create: {
     *     // ... data to create a MstSpace
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MstSpace we want to update
     *   }
     * })
     */
    upsert<T extends MstSpaceUpsertArgs>(args: SelectSubset<T, MstSpaceUpsertArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MstSpaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceCountArgs} args - Arguments to filter MstSpaces to count.
     * @example
     * // Count the number of MstSpaces
     * const count = await prisma.mstSpace.count({
     *   where: {
     *     // ... the filter for the MstSpaces we want to count
     *   }
     * })
    **/
    count<T extends MstSpaceCountArgs>(
      args?: Subset<T, MstSpaceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MstSpaceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MstSpace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MstSpaceAggregateArgs>(args: Subset<T, MstSpaceAggregateArgs>): Prisma.PrismaPromise<GetMstSpaceAggregateType<T>>

    /**
     * Group by MstSpace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstSpaceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MstSpaceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MstSpaceGroupByArgs['orderBy'] }
        : { orderBy?: MstSpaceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MstSpaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMstSpaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MstSpace model
   */
  readonly fields: MstSpaceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MstSpace.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MstSpaceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mstTeam<T extends MstSpace$mstTeamArgs<ExtArgs> = {}>(args?: Subset<T, MstSpace$mstTeamArgs<ExtArgs>>): Prisma__MstTeamClient<$Result.GetResult<Prisma.$MstTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tasks<T extends MstSpace$tasksArgs<ExtArgs> = {}>(args?: Subset<T, MstSpace$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ints<T extends MstSpace$intsArgs<ExtArgs> = {}>(args?: Subset<T, MstSpace$intsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MstSpace model
   */
  interface MstSpaceFieldRefs {
    readonly id: FieldRef<"MstSpace", 'String'>
    readonly name: FieldRef<"MstSpace", 'String'>
    readonly key: FieldRef<"MstSpace", 'String'>
    readonly owner: FieldRef<"MstSpace", 'String'>
    readonly status: FieldRef<"MstSpace", 'String'>
    readonly mstTeamId: FieldRef<"MstSpace", 'Int'>
    readonly createdAt: FieldRef<"MstSpace", 'DateTime'>
    readonly updatedAt: FieldRef<"MstSpace", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MstSpace findUnique
   */
  export type MstSpaceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * Filter, which MstSpace to fetch.
     */
    where: MstSpaceWhereUniqueInput
  }

  /**
   * MstSpace findUniqueOrThrow
   */
  export type MstSpaceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * Filter, which MstSpace to fetch.
     */
    where: MstSpaceWhereUniqueInput
  }

  /**
   * MstSpace findFirst
   */
  export type MstSpaceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * Filter, which MstSpace to fetch.
     */
    where?: MstSpaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstSpaces to fetch.
     */
    orderBy?: MstSpaceOrderByWithRelationInput | MstSpaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstSpaces.
     */
    cursor?: MstSpaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstSpaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstSpaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstSpaces.
     */
    distinct?: MstSpaceScalarFieldEnum | MstSpaceScalarFieldEnum[]
  }

  /**
   * MstSpace findFirstOrThrow
   */
  export type MstSpaceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * Filter, which MstSpace to fetch.
     */
    where?: MstSpaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstSpaces to fetch.
     */
    orderBy?: MstSpaceOrderByWithRelationInput | MstSpaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstSpaces.
     */
    cursor?: MstSpaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstSpaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstSpaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstSpaces.
     */
    distinct?: MstSpaceScalarFieldEnum | MstSpaceScalarFieldEnum[]
  }

  /**
   * MstSpace findMany
   */
  export type MstSpaceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * Filter, which MstSpaces to fetch.
     */
    where?: MstSpaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstSpaces to fetch.
     */
    orderBy?: MstSpaceOrderByWithRelationInput | MstSpaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MstSpaces.
     */
    cursor?: MstSpaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstSpaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstSpaces.
     */
    skip?: number
    distinct?: MstSpaceScalarFieldEnum | MstSpaceScalarFieldEnum[]
  }

  /**
   * MstSpace create
   */
  export type MstSpaceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * The data needed to create a MstSpace.
     */
    data: XOR<MstSpaceCreateInput, MstSpaceUncheckedCreateInput>
  }

  /**
   * MstSpace createMany
   */
  export type MstSpaceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MstSpaces.
     */
    data: MstSpaceCreateManyInput | MstSpaceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstSpace createManyAndReturn
   */
  export type MstSpaceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * The data used to create many MstSpaces.
     */
    data: MstSpaceCreateManyInput | MstSpaceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstSpace update
   */
  export type MstSpaceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * The data needed to update a MstSpace.
     */
    data: XOR<MstSpaceUpdateInput, MstSpaceUncheckedUpdateInput>
    /**
     * Choose, which MstSpace to update.
     */
    where: MstSpaceWhereUniqueInput
  }

  /**
   * MstSpace updateMany
   */
  export type MstSpaceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MstSpaces.
     */
    data: XOR<MstSpaceUpdateManyMutationInput, MstSpaceUncheckedUpdateManyInput>
    /**
     * Filter which MstSpaces to update
     */
    where?: MstSpaceWhereInput
    /**
     * Limit how many MstSpaces to update.
     */
    limit?: number
  }

  /**
   * MstSpace updateManyAndReturn
   */
  export type MstSpaceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * The data used to update MstSpaces.
     */
    data: XOR<MstSpaceUpdateManyMutationInput, MstSpaceUncheckedUpdateManyInput>
    /**
     * Filter which MstSpaces to update
     */
    where?: MstSpaceWhereInput
    /**
     * Limit how many MstSpaces to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstSpace upsert
   */
  export type MstSpaceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * The filter to search for the MstSpace to update in case it exists.
     */
    where: MstSpaceWhereUniqueInput
    /**
     * In case the MstSpace found by the `where` argument doesn't exist, create a new MstSpace with this data.
     */
    create: XOR<MstSpaceCreateInput, MstSpaceUncheckedCreateInput>
    /**
     * In case the MstSpace was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MstSpaceUpdateInput, MstSpaceUncheckedUpdateInput>
  }

  /**
   * MstSpace delete
   */
  export type MstSpaceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    /**
     * Filter which MstSpace to delete.
     */
    where: MstSpaceWhereUniqueInput
  }

  /**
   * MstSpace deleteMany
   */
  export type MstSpaceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstSpaces to delete
     */
    where?: MstSpaceWhereInput
    /**
     * Limit how many MstSpaces to delete.
     */
    limit?: number
  }

  /**
   * MstSpace.mstTeam
   */
  export type MstSpace$mstTeamArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTeam
     */
    select?: MstTeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTeam
     */
    omit?: MstTeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTeamInclude<ExtArgs> | null
    where?: MstTeamWhereInput
  }

  /**
   * MstSpace.tasks
   */
  export type MstSpace$tasksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    where?: MstTaskWhereInput
    orderBy?: MstTaskOrderByWithRelationInput | MstTaskOrderByWithRelationInput[]
    cursor?: MstTaskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstTaskScalarFieldEnum | MstTaskScalarFieldEnum[]
  }

  /**
   * MstSpace.ints
   */
  export type MstSpace$intsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    where?: MstIntWhereInput
    orderBy?: MstIntOrderByWithRelationInput | MstIntOrderByWithRelationInput[]
    cursor?: MstIntWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstIntScalarFieldEnum | MstIntScalarFieldEnum[]
  }

  /**
   * MstSpace without action
   */
  export type MstSpaceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
  }


  /**
   * Model MstTask
   */

  export type AggregateMstTask = {
    _count: MstTaskCountAggregateOutputType | null
    _avg: MstTaskAvgAggregateOutputType | null
    _sum: MstTaskSumAggregateOutputType | null
    _min: MstTaskMinAggregateOutputType | null
    _max: MstTaskMaxAggregateOutputType | null
  }

  export type MstTaskAvgAggregateOutputType = {
    actualPoint: number | null
    estimatePoint: number | null
    timeTrackedMs: number | null
  }

  export type MstTaskSumAggregateOutputType = {
    actualPoint: number | null
    estimatePoint: number | null
    timeTrackedMs: number | null
  }

  export type MstTaskMinAggregateOutputType = {
    id: string | null
    taskName: string | null
    assignee: string | null
    assigneeId: string | null
    spaceId: string | null
    startDate: Date | null
    dueDate: Date | null
    priority: string | null
    status: string | null
    actualPoint: number | null
    estimatePoint: number | null
    timeTrackedMs: number | null
    url: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstTaskMaxAggregateOutputType = {
    id: string | null
    taskName: string | null
    assignee: string | null
    assigneeId: string | null
    spaceId: string | null
    startDate: Date | null
    dueDate: Date | null
    priority: string | null
    status: string | null
    actualPoint: number | null
    estimatePoint: number | null
    timeTrackedMs: number | null
    url: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstTaskCountAggregateOutputType = {
    id: number
    taskName: number
    assignee: number
    assigneeId: number
    spaceId: number
    startDate: number
    dueDate: number
    priority: number
    status: number
    actualPoint: number
    estimatePoint: number
    timeTrackedMs: number
    url: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MstTaskAvgAggregateInputType = {
    actualPoint?: true
    estimatePoint?: true
    timeTrackedMs?: true
  }

  export type MstTaskSumAggregateInputType = {
    actualPoint?: true
    estimatePoint?: true
    timeTrackedMs?: true
  }

  export type MstTaskMinAggregateInputType = {
    id?: true
    taskName?: true
    assignee?: true
    assigneeId?: true
    spaceId?: true
    startDate?: true
    dueDate?: true
    priority?: true
    status?: true
    actualPoint?: true
    estimatePoint?: true
    timeTrackedMs?: true
    url?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstTaskMaxAggregateInputType = {
    id?: true
    taskName?: true
    assignee?: true
    assigneeId?: true
    spaceId?: true
    startDate?: true
    dueDate?: true
    priority?: true
    status?: true
    actualPoint?: true
    estimatePoint?: true
    timeTrackedMs?: true
    url?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstTaskCountAggregateInputType = {
    id?: true
    taskName?: true
    assignee?: true
    assigneeId?: true
    spaceId?: true
    startDate?: true
    dueDate?: true
    priority?: true
    status?: true
    actualPoint?: true
    estimatePoint?: true
    timeTrackedMs?: true
    url?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MstTaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstTask to aggregate.
     */
    where?: MstTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTasks to fetch.
     */
    orderBy?: MstTaskOrderByWithRelationInput | MstTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MstTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MstTasks
    **/
    _count?: true | MstTaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MstTaskAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MstTaskSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MstTaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MstTaskMaxAggregateInputType
  }

  export type GetMstTaskAggregateType<T extends MstTaskAggregateArgs> = {
        [P in keyof T & keyof AggregateMstTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMstTask[P]>
      : GetScalarType<T[P], AggregateMstTask[P]>
  }




  export type MstTaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstTaskWhereInput
    orderBy?: MstTaskOrderByWithAggregationInput | MstTaskOrderByWithAggregationInput[]
    by: MstTaskScalarFieldEnum[] | MstTaskScalarFieldEnum
    having?: MstTaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MstTaskCountAggregateInputType | true
    _avg?: MstTaskAvgAggregateInputType
    _sum?: MstTaskSumAggregateInputType
    _min?: MstTaskMinAggregateInputType
    _max?: MstTaskMaxAggregateInputType
  }

  export type MstTaskGroupByOutputType = {
    id: string
    taskName: string
    assignee: string | null
    assigneeId: string | null
    spaceId: string | null
    startDate: Date | null
    dueDate: Date | null
    priority: string | null
    status: string | null
    actualPoint: number
    estimatePoint: number
    timeTrackedMs: number
    url: string | null
    createdAt: Date
    updatedAt: Date
    _count: MstTaskCountAggregateOutputType | null
    _avg: MstTaskAvgAggregateOutputType | null
    _sum: MstTaskSumAggregateOutputType | null
    _min: MstTaskMinAggregateOutputType | null
    _max: MstTaskMaxAggregateOutputType | null
  }

  type GetMstTaskGroupByPayload<T extends MstTaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MstTaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MstTaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MstTaskGroupByOutputType[P]>
            : GetScalarType<T[P], MstTaskGroupByOutputType[P]>
        }
      >
    >


  export type MstTaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskName?: boolean
    assignee?: boolean
    assigneeId?: boolean
    spaceId?: boolean
    startDate?: boolean
    dueDate?: boolean
    priority?: boolean
    status?: boolean
    actualPoint?: boolean
    estimatePoint?: boolean
    timeTrackedMs?: boolean
    url?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assigneeUser?: boolean | MstTask$assigneeUserArgs<ExtArgs>
    space?: boolean | MstTask$spaceArgs<ExtArgs>
    assignees?: boolean | MstTask$assigneesArgs<ExtArgs>
    _count?: boolean | MstTaskCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstTask"]>

  export type MstTaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskName?: boolean
    assignee?: boolean
    assigneeId?: boolean
    spaceId?: boolean
    startDate?: boolean
    dueDate?: boolean
    priority?: boolean
    status?: boolean
    actualPoint?: boolean
    estimatePoint?: boolean
    timeTrackedMs?: boolean
    url?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assigneeUser?: boolean | MstTask$assigneeUserArgs<ExtArgs>
    space?: boolean | MstTask$spaceArgs<ExtArgs>
  }, ExtArgs["result"]["mstTask"]>

  export type MstTaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskName?: boolean
    assignee?: boolean
    assigneeId?: boolean
    spaceId?: boolean
    startDate?: boolean
    dueDate?: boolean
    priority?: boolean
    status?: boolean
    actualPoint?: boolean
    estimatePoint?: boolean
    timeTrackedMs?: boolean
    url?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assigneeUser?: boolean | MstTask$assigneeUserArgs<ExtArgs>
    space?: boolean | MstTask$spaceArgs<ExtArgs>
  }, ExtArgs["result"]["mstTask"]>

  export type MstTaskSelectScalar = {
    id?: boolean
    taskName?: boolean
    assignee?: boolean
    assigneeId?: boolean
    spaceId?: boolean
    startDate?: boolean
    dueDate?: boolean
    priority?: boolean
    status?: boolean
    actualPoint?: boolean
    estimatePoint?: boolean
    timeTrackedMs?: boolean
    url?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MstTaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "taskName" | "assignee" | "assigneeId" | "spaceId" | "startDate" | "dueDate" | "priority" | "status" | "actualPoint" | "estimatePoint" | "timeTrackedMs" | "url" | "createdAt" | "updatedAt", ExtArgs["result"]["mstTask"]>
  export type MstTaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assigneeUser?: boolean | MstTask$assigneeUserArgs<ExtArgs>
    space?: boolean | MstTask$spaceArgs<ExtArgs>
    assignees?: boolean | MstTask$assigneesArgs<ExtArgs>
    _count?: boolean | MstTaskCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MstTaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assigneeUser?: boolean | MstTask$assigneeUserArgs<ExtArgs>
    space?: boolean | MstTask$spaceArgs<ExtArgs>
  }
  export type MstTaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assigneeUser?: boolean | MstTask$assigneeUserArgs<ExtArgs>
    space?: boolean | MstTask$spaceArgs<ExtArgs>
  }

  export type $MstTaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MstTask"
    objects: {
      assigneeUser: Prisma.$MstUserPayload<ExtArgs> | null
      space: Prisma.$MstSpacePayload<ExtArgs> | null
      assignees: Prisma.$MstTaskAssigneePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      taskName: string
      assignee: string | null
      assigneeId: string | null
      spaceId: string | null
      startDate: Date | null
      dueDate: Date | null
      priority: string | null
      status: string | null
      actualPoint: number
      estimatePoint: number
      timeTrackedMs: number
      url: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mstTask"]>
    composites: {}
  }

  type MstTaskGetPayload<S extends boolean | null | undefined | MstTaskDefaultArgs> = $Result.GetResult<Prisma.$MstTaskPayload, S>

  type MstTaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MstTaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MstTaskCountAggregateInputType | true
    }

  export interface MstTaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MstTask'], meta: { name: 'MstTask' } }
    /**
     * Find zero or one MstTask that matches the filter.
     * @param {MstTaskFindUniqueArgs} args - Arguments to find a MstTask
     * @example
     * // Get one MstTask
     * const mstTask = await prisma.mstTask.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MstTaskFindUniqueArgs>(args: SelectSubset<T, MstTaskFindUniqueArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MstTask that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MstTaskFindUniqueOrThrowArgs} args - Arguments to find a MstTask
     * @example
     * // Get one MstTask
     * const mstTask = await prisma.mstTask.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MstTaskFindUniqueOrThrowArgs>(args: SelectSubset<T, MstTaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstTask that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskFindFirstArgs} args - Arguments to find a MstTask
     * @example
     * // Get one MstTask
     * const mstTask = await prisma.mstTask.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MstTaskFindFirstArgs>(args?: SelectSubset<T, MstTaskFindFirstArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstTask that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskFindFirstOrThrowArgs} args - Arguments to find a MstTask
     * @example
     * // Get one MstTask
     * const mstTask = await prisma.mstTask.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MstTaskFindFirstOrThrowArgs>(args?: SelectSubset<T, MstTaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MstTasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MstTasks
     * const mstTasks = await prisma.mstTask.findMany()
     * 
     * // Get first 10 MstTasks
     * const mstTasks = await prisma.mstTask.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mstTaskWithIdOnly = await prisma.mstTask.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MstTaskFindManyArgs>(args?: SelectSubset<T, MstTaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MstTask.
     * @param {MstTaskCreateArgs} args - Arguments to create a MstTask.
     * @example
     * // Create one MstTask
     * const MstTask = await prisma.mstTask.create({
     *   data: {
     *     // ... data to create a MstTask
     *   }
     * })
     * 
     */
    create<T extends MstTaskCreateArgs>(args: SelectSubset<T, MstTaskCreateArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MstTasks.
     * @param {MstTaskCreateManyArgs} args - Arguments to create many MstTasks.
     * @example
     * // Create many MstTasks
     * const mstTask = await prisma.mstTask.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MstTaskCreateManyArgs>(args?: SelectSubset<T, MstTaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MstTasks and returns the data saved in the database.
     * @param {MstTaskCreateManyAndReturnArgs} args - Arguments to create many MstTasks.
     * @example
     * // Create many MstTasks
     * const mstTask = await prisma.mstTask.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MstTasks and only return the `id`
     * const mstTaskWithIdOnly = await prisma.mstTask.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MstTaskCreateManyAndReturnArgs>(args?: SelectSubset<T, MstTaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MstTask.
     * @param {MstTaskDeleteArgs} args - Arguments to delete one MstTask.
     * @example
     * // Delete one MstTask
     * const MstTask = await prisma.mstTask.delete({
     *   where: {
     *     // ... filter to delete one MstTask
     *   }
     * })
     * 
     */
    delete<T extends MstTaskDeleteArgs>(args: SelectSubset<T, MstTaskDeleteArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MstTask.
     * @param {MstTaskUpdateArgs} args - Arguments to update one MstTask.
     * @example
     * // Update one MstTask
     * const mstTask = await prisma.mstTask.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MstTaskUpdateArgs>(args: SelectSubset<T, MstTaskUpdateArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MstTasks.
     * @param {MstTaskDeleteManyArgs} args - Arguments to filter MstTasks to delete.
     * @example
     * // Delete a few MstTasks
     * const { count } = await prisma.mstTask.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MstTaskDeleteManyArgs>(args?: SelectSubset<T, MstTaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MstTasks
     * const mstTask = await prisma.mstTask.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MstTaskUpdateManyArgs>(args: SelectSubset<T, MstTaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstTasks and returns the data updated in the database.
     * @param {MstTaskUpdateManyAndReturnArgs} args - Arguments to update many MstTasks.
     * @example
     * // Update many MstTasks
     * const mstTask = await prisma.mstTask.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MstTasks and only return the `id`
     * const mstTaskWithIdOnly = await prisma.mstTask.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MstTaskUpdateManyAndReturnArgs>(args: SelectSubset<T, MstTaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MstTask.
     * @param {MstTaskUpsertArgs} args - Arguments to update or create a MstTask.
     * @example
     * // Update or create a MstTask
     * const mstTask = await prisma.mstTask.upsert({
     *   create: {
     *     // ... data to create a MstTask
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MstTask we want to update
     *   }
     * })
     */
    upsert<T extends MstTaskUpsertArgs>(args: SelectSubset<T, MstTaskUpsertArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MstTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskCountArgs} args - Arguments to filter MstTasks to count.
     * @example
     * // Count the number of MstTasks
     * const count = await prisma.mstTask.count({
     *   where: {
     *     // ... the filter for the MstTasks we want to count
     *   }
     * })
    **/
    count<T extends MstTaskCountArgs>(
      args?: Subset<T, MstTaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MstTaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MstTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MstTaskAggregateArgs>(args: Subset<T, MstTaskAggregateArgs>): Prisma.PrismaPromise<GetMstTaskAggregateType<T>>

    /**
     * Group by MstTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MstTaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MstTaskGroupByArgs['orderBy'] }
        : { orderBy?: MstTaskGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MstTaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMstTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MstTask model
   */
  readonly fields: MstTaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MstTask.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MstTaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assigneeUser<T extends MstTask$assigneeUserArgs<ExtArgs> = {}>(args?: Subset<T, MstTask$assigneeUserArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    space<T extends MstTask$spaceArgs<ExtArgs> = {}>(args?: Subset<T, MstTask$spaceArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    assignees<T extends MstTask$assigneesArgs<ExtArgs> = {}>(args?: Subset<T, MstTask$assigneesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MstTask model
   */
  interface MstTaskFieldRefs {
    readonly id: FieldRef<"MstTask", 'String'>
    readonly taskName: FieldRef<"MstTask", 'String'>
    readonly assignee: FieldRef<"MstTask", 'String'>
    readonly assigneeId: FieldRef<"MstTask", 'String'>
    readonly spaceId: FieldRef<"MstTask", 'String'>
    readonly startDate: FieldRef<"MstTask", 'DateTime'>
    readonly dueDate: FieldRef<"MstTask", 'DateTime'>
    readonly priority: FieldRef<"MstTask", 'String'>
    readonly status: FieldRef<"MstTask", 'String'>
    readonly actualPoint: FieldRef<"MstTask", 'Float'>
    readonly estimatePoint: FieldRef<"MstTask", 'Float'>
    readonly timeTrackedMs: FieldRef<"MstTask", 'Int'>
    readonly url: FieldRef<"MstTask", 'String'>
    readonly createdAt: FieldRef<"MstTask", 'DateTime'>
    readonly updatedAt: FieldRef<"MstTask", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MstTask findUnique
   */
  export type MstTaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * Filter, which MstTask to fetch.
     */
    where: MstTaskWhereUniqueInput
  }

  /**
   * MstTask findUniqueOrThrow
   */
  export type MstTaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * Filter, which MstTask to fetch.
     */
    where: MstTaskWhereUniqueInput
  }

  /**
   * MstTask findFirst
   */
  export type MstTaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * Filter, which MstTask to fetch.
     */
    where?: MstTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTasks to fetch.
     */
    orderBy?: MstTaskOrderByWithRelationInput | MstTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstTasks.
     */
    cursor?: MstTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstTasks.
     */
    distinct?: MstTaskScalarFieldEnum | MstTaskScalarFieldEnum[]
  }

  /**
   * MstTask findFirstOrThrow
   */
  export type MstTaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * Filter, which MstTask to fetch.
     */
    where?: MstTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTasks to fetch.
     */
    orderBy?: MstTaskOrderByWithRelationInput | MstTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstTasks.
     */
    cursor?: MstTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstTasks.
     */
    distinct?: MstTaskScalarFieldEnum | MstTaskScalarFieldEnum[]
  }

  /**
   * MstTask findMany
   */
  export type MstTaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * Filter, which MstTasks to fetch.
     */
    where?: MstTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTasks to fetch.
     */
    orderBy?: MstTaskOrderByWithRelationInput | MstTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MstTasks.
     */
    cursor?: MstTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTasks.
     */
    skip?: number
    distinct?: MstTaskScalarFieldEnum | MstTaskScalarFieldEnum[]
  }

  /**
   * MstTask create
   */
  export type MstTaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * The data needed to create a MstTask.
     */
    data: XOR<MstTaskCreateInput, MstTaskUncheckedCreateInput>
  }

  /**
   * MstTask createMany
   */
  export type MstTaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MstTasks.
     */
    data: MstTaskCreateManyInput | MstTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstTask createManyAndReturn
   */
  export type MstTaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * The data used to create many MstTasks.
     */
    data: MstTaskCreateManyInput | MstTaskCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstTask update
   */
  export type MstTaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * The data needed to update a MstTask.
     */
    data: XOR<MstTaskUpdateInput, MstTaskUncheckedUpdateInput>
    /**
     * Choose, which MstTask to update.
     */
    where: MstTaskWhereUniqueInput
  }

  /**
   * MstTask updateMany
   */
  export type MstTaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MstTasks.
     */
    data: XOR<MstTaskUpdateManyMutationInput, MstTaskUncheckedUpdateManyInput>
    /**
     * Filter which MstTasks to update
     */
    where?: MstTaskWhereInput
    /**
     * Limit how many MstTasks to update.
     */
    limit?: number
  }

  /**
   * MstTask updateManyAndReturn
   */
  export type MstTaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * The data used to update MstTasks.
     */
    data: XOR<MstTaskUpdateManyMutationInput, MstTaskUncheckedUpdateManyInput>
    /**
     * Filter which MstTasks to update
     */
    where?: MstTaskWhereInput
    /**
     * Limit how many MstTasks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstTask upsert
   */
  export type MstTaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * The filter to search for the MstTask to update in case it exists.
     */
    where: MstTaskWhereUniqueInput
    /**
     * In case the MstTask found by the `where` argument doesn't exist, create a new MstTask with this data.
     */
    create: XOR<MstTaskCreateInput, MstTaskUncheckedCreateInput>
    /**
     * In case the MstTask was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MstTaskUpdateInput, MstTaskUncheckedUpdateInput>
  }

  /**
   * MstTask delete
   */
  export type MstTaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
    /**
     * Filter which MstTask to delete.
     */
    where: MstTaskWhereUniqueInput
  }

  /**
   * MstTask deleteMany
   */
  export type MstTaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstTasks to delete
     */
    where?: MstTaskWhereInput
    /**
     * Limit how many MstTasks to delete.
     */
    limit?: number
  }

  /**
   * MstTask.assigneeUser
   */
  export type MstTask$assigneeUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    where?: MstUserWhereInput
  }

  /**
   * MstTask.space
   */
  export type MstTask$spaceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    where?: MstSpaceWhereInput
  }

  /**
   * MstTask.assignees
   */
  export type MstTask$assigneesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    where?: MstTaskAssigneeWhereInput
    orderBy?: MstTaskAssigneeOrderByWithRelationInput | MstTaskAssigneeOrderByWithRelationInput[]
    cursor?: MstTaskAssigneeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MstTaskAssigneeScalarFieldEnum | MstTaskAssigneeScalarFieldEnum[]
  }

  /**
   * MstTask without action
   */
  export type MstTaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTask
     */
    select?: MstTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTask
     */
    omit?: MstTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskInclude<ExtArgs> | null
  }


  /**
   * Model MstTaskAssignee
   */

  export type AggregateMstTaskAssignee = {
    _count: MstTaskAssigneeCountAggregateOutputType | null
    _min: MstTaskAssigneeMinAggregateOutputType | null
    _max: MstTaskAssigneeMaxAggregateOutputType | null
  }

  export type MstTaskAssigneeMinAggregateOutputType = {
    id: string | null
    taskId: string | null
    assigneeId: string | null
    assigneeName: string | null
    spaceId: string | null
    spaceName: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstTaskAssigneeMaxAggregateOutputType = {
    id: string | null
    taskId: string | null
    assigneeId: string | null
    assigneeName: string | null
    spaceId: string | null
    spaceName: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MstTaskAssigneeCountAggregateOutputType = {
    id: number
    taskId: number
    assigneeId: number
    assigneeName: number
    spaceId: number
    spaceName: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MstTaskAssigneeMinAggregateInputType = {
    id?: true
    taskId?: true
    assigneeId?: true
    assigneeName?: true
    spaceId?: true
    spaceName?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstTaskAssigneeMaxAggregateInputType = {
    id?: true
    taskId?: true
    assigneeId?: true
    assigneeName?: true
    spaceId?: true
    spaceName?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MstTaskAssigneeCountAggregateInputType = {
    id?: true
    taskId?: true
    assigneeId?: true
    assigneeName?: true
    spaceId?: true
    spaceName?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MstTaskAssigneeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstTaskAssignee to aggregate.
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTaskAssignees to fetch.
     */
    orderBy?: MstTaskAssigneeOrderByWithRelationInput | MstTaskAssigneeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MstTaskAssigneeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTaskAssignees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTaskAssignees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MstTaskAssignees
    **/
    _count?: true | MstTaskAssigneeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MstTaskAssigneeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MstTaskAssigneeMaxAggregateInputType
  }

  export type GetMstTaskAssigneeAggregateType<T extends MstTaskAssigneeAggregateArgs> = {
        [P in keyof T & keyof AggregateMstTaskAssignee]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMstTaskAssignee[P]>
      : GetScalarType<T[P], AggregateMstTaskAssignee[P]>
  }




  export type MstTaskAssigneeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstTaskAssigneeWhereInput
    orderBy?: MstTaskAssigneeOrderByWithAggregationInput | MstTaskAssigneeOrderByWithAggregationInput[]
    by: MstTaskAssigneeScalarFieldEnum[] | MstTaskAssigneeScalarFieldEnum
    having?: MstTaskAssigneeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MstTaskAssigneeCountAggregateInputType | true
    _min?: MstTaskAssigneeMinAggregateInputType
    _max?: MstTaskAssigneeMaxAggregateInputType
  }

  export type MstTaskAssigneeGroupByOutputType = {
    id: string
    taskId: string
    assigneeId: string
    assigneeName: string | null
    spaceId: string | null
    spaceName: string | null
    createdAt: Date
    updatedAt: Date
    _count: MstTaskAssigneeCountAggregateOutputType | null
    _min: MstTaskAssigneeMinAggregateOutputType | null
    _max: MstTaskAssigneeMaxAggregateOutputType | null
  }

  type GetMstTaskAssigneeGroupByPayload<T extends MstTaskAssigneeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MstTaskAssigneeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MstTaskAssigneeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MstTaskAssigneeGroupByOutputType[P]>
            : GetScalarType<T[P], MstTaskAssigneeGroupByOutputType[P]>
        }
      >
    >


  export type MstTaskAssigneeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    assigneeId?: boolean
    assigneeName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    task?: boolean | MstTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstTaskAssignee"]>

  export type MstTaskAssigneeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    assigneeId?: boolean
    assigneeName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    task?: boolean | MstTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstTaskAssignee"]>

  export type MstTaskAssigneeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    assigneeId?: boolean
    assigneeName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    task?: boolean | MstTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mstTaskAssignee"]>

  export type MstTaskAssigneeSelectScalar = {
    id?: boolean
    taskId?: boolean
    assigneeId?: boolean
    assigneeName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MstTaskAssigneeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "taskId" | "assigneeId" | "assigneeName" | "spaceId" | "spaceName" | "createdAt" | "updatedAt", ExtArgs["result"]["mstTaskAssignee"]>
  export type MstTaskAssigneeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | MstTaskDefaultArgs<ExtArgs>
  }
  export type MstTaskAssigneeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | MstTaskDefaultArgs<ExtArgs>
  }
  export type MstTaskAssigneeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | MstTaskDefaultArgs<ExtArgs>
  }

  export type $MstTaskAssigneePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MstTaskAssignee"
    objects: {
      task: Prisma.$MstTaskPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      taskId: string
      assigneeId: string
      assigneeName: string | null
      spaceId: string | null
      spaceName: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mstTaskAssignee"]>
    composites: {}
  }

  type MstTaskAssigneeGetPayload<S extends boolean | null | undefined | MstTaskAssigneeDefaultArgs> = $Result.GetResult<Prisma.$MstTaskAssigneePayload, S>

  type MstTaskAssigneeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MstTaskAssigneeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MstTaskAssigneeCountAggregateInputType | true
    }

  export interface MstTaskAssigneeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MstTaskAssignee'], meta: { name: 'MstTaskAssignee' } }
    /**
     * Find zero or one MstTaskAssignee that matches the filter.
     * @param {MstTaskAssigneeFindUniqueArgs} args - Arguments to find a MstTaskAssignee
     * @example
     * // Get one MstTaskAssignee
     * const mstTaskAssignee = await prisma.mstTaskAssignee.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MstTaskAssigneeFindUniqueArgs>(args: SelectSubset<T, MstTaskAssigneeFindUniqueArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MstTaskAssignee that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MstTaskAssigneeFindUniqueOrThrowArgs} args - Arguments to find a MstTaskAssignee
     * @example
     * // Get one MstTaskAssignee
     * const mstTaskAssignee = await prisma.mstTaskAssignee.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MstTaskAssigneeFindUniqueOrThrowArgs>(args: SelectSubset<T, MstTaskAssigneeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstTaskAssignee that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeFindFirstArgs} args - Arguments to find a MstTaskAssignee
     * @example
     * // Get one MstTaskAssignee
     * const mstTaskAssignee = await prisma.mstTaskAssignee.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MstTaskAssigneeFindFirstArgs>(args?: SelectSubset<T, MstTaskAssigneeFindFirstArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstTaskAssignee that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeFindFirstOrThrowArgs} args - Arguments to find a MstTaskAssignee
     * @example
     * // Get one MstTaskAssignee
     * const mstTaskAssignee = await prisma.mstTaskAssignee.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MstTaskAssigneeFindFirstOrThrowArgs>(args?: SelectSubset<T, MstTaskAssigneeFindFirstOrThrowArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MstTaskAssignees that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MstTaskAssignees
     * const mstTaskAssignees = await prisma.mstTaskAssignee.findMany()
     * 
     * // Get first 10 MstTaskAssignees
     * const mstTaskAssignees = await prisma.mstTaskAssignee.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mstTaskAssigneeWithIdOnly = await prisma.mstTaskAssignee.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MstTaskAssigneeFindManyArgs>(args?: SelectSubset<T, MstTaskAssigneeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MstTaskAssignee.
     * @param {MstTaskAssigneeCreateArgs} args - Arguments to create a MstTaskAssignee.
     * @example
     * // Create one MstTaskAssignee
     * const MstTaskAssignee = await prisma.mstTaskAssignee.create({
     *   data: {
     *     // ... data to create a MstTaskAssignee
     *   }
     * })
     * 
     */
    create<T extends MstTaskAssigneeCreateArgs>(args: SelectSubset<T, MstTaskAssigneeCreateArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MstTaskAssignees.
     * @param {MstTaskAssigneeCreateManyArgs} args - Arguments to create many MstTaskAssignees.
     * @example
     * // Create many MstTaskAssignees
     * const mstTaskAssignee = await prisma.mstTaskAssignee.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MstTaskAssigneeCreateManyArgs>(args?: SelectSubset<T, MstTaskAssigneeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MstTaskAssignees and returns the data saved in the database.
     * @param {MstTaskAssigneeCreateManyAndReturnArgs} args - Arguments to create many MstTaskAssignees.
     * @example
     * // Create many MstTaskAssignees
     * const mstTaskAssignee = await prisma.mstTaskAssignee.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MstTaskAssignees and only return the `id`
     * const mstTaskAssigneeWithIdOnly = await prisma.mstTaskAssignee.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MstTaskAssigneeCreateManyAndReturnArgs>(args?: SelectSubset<T, MstTaskAssigneeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MstTaskAssignee.
     * @param {MstTaskAssigneeDeleteArgs} args - Arguments to delete one MstTaskAssignee.
     * @example
     * // Delete one MstTaskAssignee
     * const MstTaskAssignee = await prisma.mstTaskAssignee.delete({
     *   where: {
     *     // ... filter to delete one MstTaskAssignee
     *   }
     * })
     * 
     */
    delete<T extends MstTaskAssigneeDeleteArgs>(args: SelectSubset<T, MstTaskAssigneeDeleteArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MstTaskAssignee.
     * @param {MstTaskAssigneeUpdateArgs} args - Arguments to update one MstTaskAssignee.
     * @example
     * // Update one MstTaskAssignee
     * const mstTaskAssignee = await prisma.mstTaskAssignee.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MstTaskAssigneeUpdateArgs>(args: SelectSubset<T, MstTaskAssigneeUpdateArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MstTaskAssignees.
     * @param {MstTaskAssigneeDeleteManyArgs} args - Arguments to filter MstTaskAssignees to delete.
     * @example
     * // Delete a few MstTaskAssignees
     * const { count } = await prisma.mstTaskAssignee.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MstTaskAssigneeDeleteManyArgs>(args?: SelectSubset<T, MstTaskAssigneeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstTaskAssignees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MstTaskAssignees
     * const mstTaskAssignee = await prisma.mstTaskAssignee.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MstTaskAssigneeUpdateManyArgs>(args: SelectSubset<T, MstTaskAssigneeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstTaskAssignees and returns the data updated in the database.
     * @param {MstTaskAssigneeUpdateManyAndReturnArgs} args - Arguments to update many MstTaskAssignees.
     * @example
     * // Update many MstTaskAssignees
     * const mstTaskAssignee = await prisma.mstTaskAssignee.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MstTaskAssignees and only return the `id`
     * const mstTaskAssigneeWithIdOnly = await prisma.mstTaskAssignee.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MstTaskAssigneeUpdateManyAndReturnArgs>(args: SelectSubset<T, MstTaskAssigneeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MstTaskAssignee.
     * @param {MstTaskAssigneeUpsertArgs} args - Arguments to update or create a MstTaskAssignee.
     * @example
     * // Update or create a MstTaskAssignee
     * const mstTaskAssignee = await prisma.mstTaskAssignee.upsert({
     *   create: {
     *     // ... data to create a MstTaskAssignee
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MstTaskAssignee we want to update
     *   }
     * })
     */
    upsert<T extends MstTaskAssigneeUpsertArgs>(args: SelectSubset<T, MstTaskAssigneeUpsertArgs<ExtArgs>>): Prisma__MstTaskAssigneeClient<$Result.GetResult<Prisma.$MstTaskAssigneePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MstTaskAssignees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeCountArgs} args - Arguments to filter MstTaskAssignees to count.
     * @example
     * // Count the number of MstTaskAssignees
     * const count = await prisma.mstTaskAssignee.count({
     *   where: {
     *     // ... the filter for the MstTaskAssignees we want to count
     *   }
     * })
    **/
    count<T extends MstTaskAssigneeCountArgs>(
      args?: Subset<T, MstTaskAssigneeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MstTaskAssigneeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MstTaskAssignee.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MstTaskAssigneeAggregateArgs>(args: Subset<T, MstTaskAssigneeAggregateArgs>): Prisma.PrismaPromise<GetMstTaskAssigneeAggregateType<T>>

    /**
     * Group by MstTaskAssignee.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstTaskAssigneeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MstTaskAssigneeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MstTaskAssigneeGroupByArgs['orderBy'] }
        : { orderBy?: MstTaskAssigneeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MstTaskAssigneeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMstTaskAssigneeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MstTaskAssignee model
   */
  readonly fields: MstTaskAssigneeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MstTaskAssignee.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MstTaskAssigneeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    task<T extends MstTaskDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MstTaskDefaultArgs<ExtArgs>>): Prisma__MstTaskClient<$Result.GetResult<Prisma.$MstTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MstTaskAssignee model
   */
  interface MstTaskAssigneeFieldRefs {
    readonly id: FieldRef<"MstTaskAssignee", 'String'>
    readonly taskId: FieldRef<"MstTaskAssignee", 'String'>
    readonly assigneeId: FieldRef<"MstTaskAssignee", 'String'>
    readonly assigneeName: FieldRef<"MstTaskAssignee", 'String'>
    readonly spaceId: FieldRef<"MstTaskAssignee", 'String'>
    readonly spaceName: FieldRef<"MstTaskAssignee", 'String'>
    readonly createdAt: FieldRef<"MstTaskAssignee", 'DateTime'>
    readonly updatedAt: FieldRef<"MstTaskAssignee", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MstTaskAssignee findUnique
   */
  export type MstTaskAssigneeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * Filter, which MstTaskAssignee to fetch.
     */
    where: MstTaskAssigneeWhereUniqueInput
  }

  /**
   * MstTaskAssignee findUniqueOrThrow
   */
  export type MstTaskAssigneeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * Filter, which MstTaskAssignee to fetch.
     */
    where: MstTaskAssigneeWhereUniqueInput
  }

  /**
   * MstTaskAssignee findFirst
   */
  export type MstTaskAssigneeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * Filter, which MstTaskAssignee to fetch.
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTaskAssignees to fetch.
     */
    orderBy?: MstTaskAssigneeOrderByWithRelationInput | MstTaskAssigneeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstTaskAssignees.
     */
    cursor?: MstTaskAssigneeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTaskAssignees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTaskAssignees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstTaskAssignees.
     */
    distinct?: MstTaskAssigneeScalarFieldEnum | MstTaskAssigneeScalarFieldEnum[]
  }

  /**
   * MstTaskAssignee findFirstOrThrow
   */
  export type MstTaskAssigneeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * Filter, which MstTaskAssignee to fetch.
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTaskAssignees to fetch.
     */
    orderBy?: MstTaskAssigneeOrderByWithRelationInput | MstTaskAssigneeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstTaskAssignees.
     */
    cursor?: MstTaskAssigneeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTaskAssignees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTaskAssignees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstTaskAssignees.
     */
    distinct?: MstTaskAssigneeScalarFieldEnum | MstTaskAssigneeScalarFieldEnum[]
  }

  /**
   * MstTaskAssignee findMany
   */
  export type MstTaskAssigneeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * Filter, which MstTaskAssignees to fetch.
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstTaskAssignees to fetch.
     */
    orderBy?: MstTaskAssigneeOrderByWithRelationInput | MstTaskAssigneeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MstTaskAssignees.
     */
    cursor?: MstTaskAssigneeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstTaskAssignees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstTaskAssignees.
     */
    skip?: number
    distinct?: MstTaskAssigneeScalarFieldEnum | MstTaskAssigneeScalarFieldEnum[]
  }

  /**
   * MstTaskAssignee create
   */
  export type MstTaskAssigneeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * The data needed to create a MstTaskAssignee.
     */
    data: XOR<MstTaskAssigneeCreateInput, MstTaskAssigneeUncheckedCreateInput>
  }

  /**
   * MstTaskAssignee createMany
   */
  export type MstTaskAssigneeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MstTaskAssignees.
     */
    data: MstTaskAssigneeCreateManyInput | MstTaskAssigneeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstTaskAssignee createManyAndReturn
   */
  export type MstTaskAssigneeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * The data used to create many MstTaskAssignees.
     */
    data: MstTaskAssigneeCreateManyInput | MstTaskAssigneeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstTaskAssignee update
   */
  export type MstTaskAssigneeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * The data needed to update a MstTaskAssignee.
     */
    data: XOR<MstTaskAssigneeUpdateInput, MstTaskAssigneeUncheckedUpdateInput>
    /**
     * Choose, which MstTaskAssignee to update.
     */
    where: MstTaskAssigneeWhereUniqueInput
  }

  /**
   * MstTaskAssignee updateMany
   */
  export type MstTaskAssigneeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MstTaskAssignees.
     */
    data: XOR<MstTaskAssigneeUpdateManyMutationInput, MstTaskAssigneeUncheckedUpdateManyInput>
    /**
     * Filter which MstTaskAssignees to update
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * Limit how many MstTaskAssignees to update.
     */
    limit?: number
  }

  /**
   * MstTaskAssignee updateManyAndReturn
   */
  export type MstTaskAssigneeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * The data used to update MstTaskAssignees.
     */
    data: XOR<MstTaskAssigneeUpdateManyMutationInput, MstTaskAssigneeUncheckedUpdateManyInput>
    /**
     * Filter which MstTaskAssignees to update
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * Limit how many MstTaskAssignees to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstTaskAssignee upsert
   */
  export type MstTaskAssigneeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * The filter to search for the MstTaskAssignee to update in case it exists.
     */
    where: MstTaskAssigneeWhereUniqueInput
    /**
     * In case the MstTaskAssignee found by the `where` argument doesn't exist, create a new MstTaskAssignee with this data.
     */
    create: XOR<MstTaskAssigneeCreateInput, MstTaskAssigneeUncheckedCreateInput>
    /**
     * In case the MstTaskAssignee was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MstTaskAssigneeUpdateInput, MstTaskAssigneeUncheckedUpdateInput>
  }

  /**
   * MstTaskAssignee delete
   */
  export type MstTaskAssigneeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
    /**
     * Filter which MstTaskAssignee to delete.
     */
    where: MstTaskAssigneeWhereUniqueInput
  }

  /**
   * MstTaskAssignee deleteMany
   */
  export type MstTaskAssigneeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstTaskAssignees to delete
     */
    where?: MstTaskAssigneeWhereInput
    /**
     * Limit how many MstTaskAssignees to delete.
     */
    limit?: number
  }

  /**
   * MstTaskAssignee without action
   */
  export type MstTaskAssigneeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstTaskAssignee
     */
    select?: MstTaskAssigneeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstTaskAssignee
     */
    omit?: MstTaskAssigneeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstTaskAssigneeInclude<ExtArgs> | null
  }


  /**
   * Model MstInt
   */

  export type AggregateMstInt = {
    _count: MstIntCountAggregateOutputType | null
    _avg: MstIntAvgAggregateOutputType | null
    _sum: MstIntSumAggregateOutputType | null
    _min: MstIntMinAggregateOutputType | null
    _max: MstIntMaxAggregateOutputType | null
  }

  export type MstIntAvgAggregateOutputType = {
    id: number | null
    month: number | null
    year: number | null
    recordCount: number | null
  }

  export type MstIntSumAggregateOutputType = {
    id: number | null
    month: number | null
    year: number | null
    recordCount: number | null
  }

  export type MstIntMinAggregateOutputType = {
    id: number | null
    pulledAt: Date | null
    userId: string | null
    userName: string | null
    spaceId: string | null
    spaceName: string | null
    month: number | null
    year: number | null
    recordCount: number | null
    note: string | null
  }

  export type MstIntMaxAggregateOutputType = {
    id: number | null
    pulledAt: Date | null
    userId: string | null
    userName: string | null
    spaceId: string | null
    spaceName: string | null
    month: number | null
    year: number | null
    recordCount: number | null
    note: string | null
  }

  export type MstIntCountAggregateOutputType = {
    id: number
    pulledAt: number
    userId: number
    userName: number
    spaceId: number
    spaceName: number
    month: number
    year: number
    recordCount: number
    note: number
    _all: number
  }


  export type MstIntAvgAggregateInputType = {
    id?: true
    month?: true
    year?: true
    recordCount?: true
  }

  export type MstIntSumAggregateInputType = {
    id?: true
    month?: true
    year?: true
    recordCount?: true
  }

  export type MstIntMinAggregateInputType = {
    id?: true
    pulledAt?: true
    userId?: true
    userName?: true
    spaceId?: true
    spaceName?: true
    month?: true
    year?: true
    recordCount?: true
    note?: true
  }

  export type MstIntMaxAggregateInputType = {
    id?: true
    pulledAt?: true
    userId?: true
    userName?: true
    spaceId?: true
    spaceName?: true
    month?: true
    year?: true
    recordCount?: true
    note?: true
  }

  export type MstIntCountAggregateInputType = {
    id?: true
    pulledAt?: true
    userId?: true
    userName?: true
    spaceId?: true
    spaceName?: true
    month?: true
    year?: true
    recordCount?: true
    note?: true
    _all?: true
  }

  export type MstIntAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstInt to aggregate.
     */
    where?: MstIntWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstInts to fetch.
     */
    orderBy?: MstIntOrderByWithRelationInput | MstIntOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MstIntWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstInts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstInts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MstInts
    **/
    _count?: true | MstIntCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MstIntAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MstIntSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MstIntMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MstIntMaxAggregateInputType
  }

  export type GetMstIntAggregateType<T extends MstIntAggregateArgs> = {
        [P in keyof T & keyof AggregateMstInt]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMstInt[P]>
      : GetScalarType<T[P], AggregateMstInt[P]>
  }




  export type MstIntGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MstIntWhereInput
    orderBy?: MstIntOrderByWithAggregationInput | MstIntOrderByWithAggregationInput[]
    by: MstIntScalarFieldEnum[] | MstIntScalarFieldEnum
    having?: MstIntScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MstIntCountAggregateInputType | true
    _avg?: MstIntAvgAggregateInputType
    _sum?: MstIntSumAggregateInputType
    _min?: MstIntMinAggregateInputType
    _max?: MstIntMaxAggregateInputType
  }

  export type MstIntGroupByOutputType = {
    id: number
    pulledAt: Date
    userId: string | null
    userName: string | null
    spaceId: string | null
    spaceName: string | null
    month: number | null
    year: number | null
    recordCount: number | null
    note: string | null
    _count: MstIntCountAggregateOutputType | null
    _avg: MstIntAvgAggregateOutputType | null
    _sum: MstIntSumAggregateOutputType | null
    _min: MstIntMinAggregateOutputType | null
    _max: MstIntMaxAggregateOutputType | null
  }

  type GetMstIntGroupByPayload<T extends MstIntGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MstIntGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MstIntGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MstIntGroupByOutputType[P]>
            : GetScalarType<T[P], MstIntGroupByOutputType[P]>
        }
      >
    >


  export type MstIntSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pulledAt?: boolean
    userId?: boolean
    userName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    month?: boolean
    year?: boolean
    recordCount?: boolean
    note?: boolean
    user?: boolean | MstInt$userArgs<ExtArgs>
    space?: boolean | MstInt$spaceArgs<ExtArgs>
  }, ExtArgs["result"]["mstInt"]>

  export type MstIntSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pulledAt?: boolean
    userId?: boolean
    userName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    month?: boolean
    year?: boolean
    recordCount?: boolean
    note?: boolean
    user?: boolean | MstInt$userArgs<ExtArgs>
    space?: boolean | MstInt$spaceArgs<ExtArgs>
  }, ExtArgs["result"]["mstInt"]>

  export type MstIntSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pulledAt?: boolean
    userId?: boolean
    userName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    month?: boolean
    year?: boolean
    recordCount?: boolean
    note?: boolean
    user?: boolean | MstInt$userArgs<ExtArgs>
    space?: boolean | MstInt$spaceArgs<ExtArgs>
  }, ExtArgs["result"]["mstInt"]>

  export type MstIntSelectScalar = {
    id?: boolean
    pulledAt?: boolean
    userId?: boolean
    userName?: boolean
    spaceId?: boolean
    spaceName?: boolean
    month?: boolean
    year?: boolean
    recordCount?: boolean
    note?: boolean
  }

  export type MstIntOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "pulledAt" | "userId" | "userName" | "spaceId" | "spaceName" | "month" | "year" | "recordCount" | "note", ExtArgs["result"]["mstInt"]>
  export type MstIntInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | MstInt$userArgs<ExtArgs>
    space?: boolean | MstInt$spaceArgs<ExtArgs>
  }
  export type MstIntIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | MstInt$userArgs<ExtArgs>
    space?: boolean | MstInt$spaceArgs<ExtArgs>
  }
  export type MstIntIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | MstInt$userArgs<ExtArgs>
    space?: boolean | MstInt$spaceArgs<ExtArgs>
  }

  export type $MstIntPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MstInt"
    objects: {
      user: Prisma.$MstUserPayload<ExtArgs> | null
      space: Prisma.$MstSpacePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      pulledAt: Date
      userId: string | null
      userName: string | null
      spaceId: string | null
      spaceName: string | null
      month: number | null
      year: number | null
      recordCount: number | null
      note: string | null
    }, ExtArgs["result"]["mstInt"]>
    composites: {}
  }

  type MstIntGetPayload<S extends boolean | null | undefined | MstIntDefaultArgs> = $Result.GetResult<Prisma.$MstIntPayload, S>

  type MstIntCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MstIntFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MstIntCountAggregateInputType | true
    }

  export interface MstIntDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MstInt'], meta: { name: 'MstInt' } }
    /**
     * Find zero or one MstInt that matches the filter.
     * @param {MstIntFindUniqueArgs} args - Arguments to find a MstInt
     * @example
     * // Get one MstInt
     * const mstInt = await prisma.mstInt.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MstIntFindUniqueArgs>(args: SelectSubset<T, MstIntFindUniqueArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MstInt that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MstIntFindUniqueOrThrowArgs} args - Arguments to find a MstInt
     * @example
     * // Get one MstInt
     * const mstInt = await prisma.mstInt.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MstIntFindUniqueOrThrowArgs>(args: SelectSubset<T, MstIntFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstInt that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntFindFirstArgs} args - Arguments to find a MstInt
     * @example
     * // Get one MstInt
     * const mstInt = await prisma.mstInt.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MstIntFindFirstArgs>(args?: SelectSubset<T, MstIntFindFirstArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MstInt that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntFindFirstOrThrowArgs} args - Arguments to find a MstInt
     * @example
     * // Get one MstInt
     * const mstInt = await prisma.mstInt.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MstIntFindFirstOrThrowArgs>(args?: SelectSubset<T, MstIntFindFirstOrThrowArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MstInts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MstInts
     * const mstInts = await prisma.mstInt.findMany()
     * 
     * // Get first 10 MstInts
     * const mstInts = await prisma.mstInt.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mstIntWithIdOnly = await prisma.mstInt.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MstIntFindManyArgs>(args?: SelectSubset<T, MstIntFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MstInt.
     * @param {MstIntCreateArgs} args - Arguments to create a MstInt.
     * @example
     * // Create one MstInt
     * const MstInt = await prisma.mstInt.create({
     *   data: {
     *     // ... data to create a MstInt
     *   }
     * })
     * 
     */
    create<T extends MstIntCreateArgs>(args: SelectSubset<T, MstIntCreateArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MstInts.
     * @param {MstIntCreateManyArgs} args - Arguments to create many MstInts.
     * @example
     * // Create many MstInts
     * const mstInt = await prisma.mstInt.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MstIntCreateManyArgs>(args?: SelectSubset<T, MstIntCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MstInts and returns the data saved in the database.
     * @param {MstIntCreateManyAndReturnArgs} args - Arguments to create many MstInts.
     * @example
     * // Create many MstInts
     * const mstInt = await prisma.mstInt.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MstInts and only return the `id`
     * const mstIntWithIdOnly = await prisma.mstInt.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MstIntCreateManyAndReturnArgs>(args?: SelectSubset<T, MstIntCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MstInt.
     * @param {MstIntDeleteArgs} args - Arguments to delete one MstInt.
     * @example
     * // Delete one MstInt
     * const MstInt = await prisma.mstInt.delete({
     *   where: {
     *     // ... filter to delete one MstInt
     *   }
     * })
     * 
     */
    delete<T extends MstIntDeleteArgs>(args: SelectSubset<T, MstIntDeleteArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MstInt.
     * @param {MstIntUpdateArgs} args - Arguments to update one MstInt.
     * @example
     * // Update one MstInt
     * const mstInt = await prisma.mstInt.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MstIntUpdateArgs>(args: SelectSubset<T, MstIntUpdateArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MstInts.
     * @param {MstIntDeleteManyArgs} args - Arguments to filter MstInts to delete.
     * @example
     * // Delete a few MstInts
     * const { count } = await prisma.mstInt.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MstIntDeleteManyArgs>(args?: SelectSubset<T, MstIntDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstInts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MstInts
     * const mstInt = await prisma.mstInt.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MstIntUpdateManyArgs>(args: SelectSubset<T, MstIntUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MstInts and returns the data updated in the database.
     * @param {MstIntUpdateManyAndReturnArgs} args - Arguments to update many MstInts.
     * @example
     * // Update many MstInts
     * const mstInt = await prisma.mstInt.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MstInts and only return the `id`
     * const mstIntWithIdOnly = await prisma.mstInt.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MstIntUpdateManyAndReturnArgs>(args: SelectSubset<T, MstIntUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MstInt.
     * @param {MstIntUpsertArgs} args - Arguments to update or create a MstInt.
     * @example
     * // Update or create a MstInt
     * const mstInt = await prisma.mstInt.upsert({
     *   create: {
     *     // ... data to create a MstInt
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MstInt we want to update
     *   }
     * })
     */
    upsert<T extends MstIntUpsertArgs>(args: SelectSubset<T, MstIntUpsertArgs<ExtArgs>>): Prisma__MstIntClient<$Result.GetResult<Prisma.$MstIntPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MstInts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntCountArgs} args - Arguments to filter MstInts to count.
     * @example
     * // Count the number of MstInts
     * const count = await prisma.mstInt.count({
     *   where: {
     *     // ... the filter for the MstInts we want to count
     *   }
     * })
    **/
    count<T extends MstIntCountArgs>(
      args?: Subset<T, MstIntCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MstIntCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MstInt.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MstIntAggregateArgs>(args: Subset<T, MstIntAggregateArgs>): Prisma.PrismaPromise<GetMstIntAggregateType<T>>

    /**
     * Group by MstInt.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MstIntGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MstIntGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MstIntGroupByArgs['orderBy'] }
        : { orderBy?: MstIntGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MstIntGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMstIntGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MstInt model
   */
  readonly fields: MstIntFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MstInt.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MstIntClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends MstInt$userArgs<ExtArgs> = {}>(args?: Subset<T, MstInt$userArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    space<T extends MstInt$spaceArgs<ExtArgs> = {}>(args?: Subset<T, MstInt$spaceArgs<ExtArgs>>): Prisma__MstSpaceClient<$Result.GetResult<Prisma.$MstSpacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MstInt model
   */
  interface MstIntFieldRefs {
    readonly id: FieldRef<"MstInt", 'Int'>
    readonly pulledAt: FieldRef<"MstInt", 'DateTime'>
    readonly userId: FieldRef<"MstInt", 'String'>
    readonly userName: FieldRef<"MstInt", 'String'>
    readonly spaceId: FieldRef<"MstInt", 'String'>
    readonly spaceName: FieldRef<"MstInt", 'String'>
    readonly month: FieldRef<"MstInt", 'Int'>
    readonly year: FieldRef<"MstInt", 'Int'>
    readonly recordCount: FieldRef<"MstInt", 'Int'>
    readonly note: FieldRef<"MstInt", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MstInt findUnique
   */
  export type MstIntFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * Filter, which MstInt to fetch.
     */
    where: MstIntWhereUniqueInput
  }

  /**
   * MstInt findUniqueOrThrow
   */
  export type MstIntFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * Filter, which MstInt to fetch.
     */
    where: MstIntWhereUniqueInput
  }

  /**
   * MstInt findFirst
   */
  export type MstIntFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * Filter, which MstInt to fetch.
     */
    where?: MstIntWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstInts to fetch.
     */
    orderBy?: MstIntOrderByWithRelationInput | MstIntOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstInts.
     */
    cursor?: MstIntWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstInts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstInts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstInts.
     */
    distinct?: MstIntScalarFieldEnum | MstIntScalarFieldEnum[]
  }

  /**
   * MstInt findFirstOrThrow
   */
  export type MstIntFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * Filter, which MstInt to fetch.
     */
    where?: MstIntWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstInts to fetch.
     */
    orderBy?: MstIntOrderByWithRelationInput | MstIntOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MstInts.
     */
    cursor?: MstIntWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstInts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstInts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MstInts.
     */
    distinct?: MstIntScalarFieldEnum | MstIntScalarFieldEnum[]
  }

  /**
   * MstInt findMany
   */
  export type MstIntFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * Filter, which MstInts to fetch.
     */
    where?: MstIntWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MstInts to fetch.
     */
    orderBy?: MstIntOrderByWithRelationInput | MstIntOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MstInts.
     */
    cursor?: MstIntWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MstInts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MstInts.
     */
    skip?: number
    distinct?: MstIntScalarFieldEnum | MstIntScalarFieldEnum[]
  }

  /**
   * MstInt create
   */
  export type MstIntCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * The data needed to create a MstInt.
     */
    data?: XOR<MstIntCreateInput, MstIntUncheckedCreateInput>
  }

  /**
   * MstInt createMany
   */
  export type MstIntCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MstInts.
     */
    data: MstIntCreateManyInput | MstIntCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MstInt createManyAndReturn
   */
  export type MstIntCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * The data used to create many MstInts.
     */
    data: MstIntCreateManyInput | MstIntCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstInt update
   */
  export type MstIntUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * The data needed to update a MstInt.
     */
    data: XOR<MstIntUpdateInput, MstIntUncheckedUpdateInput>
    /**
     * Choose, which MstInt to update.
     */
    where: MstIntWhereUniqueInput
  }

  /**
   * MstInt updateMany
   */
  export type MstIntUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MstInts.
     */
    data: XOR<MstIntUpdateManyMutationInput, MstIntUncheckedUpdateManyInput>
    /**
     * Filter which MstInts to update
     */
    where?: MstIntWhereInput
    /**
     * Limit how many MstInts to update.
     */
    limit?: number
  }

  /**
   * MstInt updateManyAndReturn
   */
  export type MstIntUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * The data used to update MstInts.
     */
    data: XOR<MstIntUpdateManyMutationInput, MstIntUncheckedUpdateManyInput>
    /**
     * Filter which MstInts to update
     */
    where?: MstIntWhereInput
    /**
     * Limit how many MstInts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MstInt upsert
   */
  export type MstIntUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * The filter to search for the MstInt to update in case it exists.
     */
    where: MstIntWhereUniqueInput
    /**
     * In case the MstInt found by the `where` argument doesn't exist, create a new MstInt with this data.
     */
    create: XOR<MstIntCreateInput, MstIntUncheckedCreateInput>
    /**
     * In case the MstInt was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MstIntUpdateInput, MstIntUncheckedUpdateInput>
  }

  /**
   * MstInt delete
   */
  export type MstIntDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
    /**
     * Filter which MstInt to delete.
     */
    where: MstIntWhereUniqueInput
  }

  /**
   * MstInt deleteMany
   */
  export type MstIntDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MstInts to delete
     */
    where?: MstIntWhereInput
    /**
     * Limit how many MstInts to delete.
     */
    limit?: number
  }

  /**
   * MstInt.user
   */
  export type MstInt$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    where?: MstUserWhereInput
  }

  /**
   * MstInt.space
   */
  export type MstInt$spaceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstSpace
     */
    select?: MstSpaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstSpace
     */
    omit?: MstSpaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstSpaceInclude<ExtArgs> | null
    where?: MstSpaceWhereInput
  }

  /**
   * MstInt without action
   */
  export type MstIntDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstInt
     */
    select?: MstIntSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstInt
     */
    omit?: MstIntOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstIntInclude<ExtArgs> | null
  }


  /**
   * Model Post
   */

  export type AggregatePost = {
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  export type PostAvgAggregateOutputType = {
    id: number | null
  }

  export type PostSumAggregateOutputType = {
    id: number | null
  }

  export type PostMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type PostMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type PostCountAggregateOutputType = {
    id: number
    name: number
    createdAt: number
    updatedAt: number
    createdById: number
    _all: number
  }


  export type PostAvgAggregateInputType = {
    id?: true
  }

  export type PostSumAggregateInputType = {
    id?: true
  }

  export type PostMinAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type PostMaxAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type PostCountAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
    _all?: true
  }

  export type PostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Post to aggregate.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Posts
    **/
    _count?: true | PostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PostMaxAggregateInputType
  }

  export type GetPostAggregateType<T extends PostAggregateArgs> = {
        [P in keyof T & keyof AggregatePost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePost[P]>
      : GetScalarType<T[P], AggregatePost[P]>
  }




  export type PostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
    orderBy?: PostOrderByWithAggregationInput | PostOrderByWithAggregationInput[]
    by: PostScalarFieldEnum[] | PostScalarFieldEnum
    having?: PostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PostCountAggregateInputType | true
    _avg?: PostAvgAggregateInputType
    _sum?: PostSumAggregateInputType
    _min?: PostMinAggregateInputType
    _max?: PostMaxAggregateInputType
  }

  export type PostGroupByOutputType = {
    id: number
    name: string
    createdAt: Date
    updatedAt: Date
    createdById: string
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  type GetPostGroupByPayload<T extends PostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PostGroupByOutputType[P]>
            : GetScalarType<T[P], PostGroupByOutputType[P]>
        }
      >
    >


  export type PostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectScalar = {
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
  }

  export type PostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "createdAt" | "updatedAt" | "createdById", ExtArgs["result"]["post"]>
  export type PostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Post"
    objects: {
      createdBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      createdAt: Date
      updatedAt: Date
      createdById: string
    }, ExtArgs["result"]["post"]>
    composites: {}
  }

  type PostGetPayload<S extends boolean | null | undefined | PostDefaultArgs> = $Result.GetResult<Prisma.$PostPayload, S>

  type PostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PostCountAggregateInputType | true
    }

  export interface PostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Post'], meta: { name: 'Post' } }
    /**
     * Find zero or one Post that matches the filter.
     * @param {PostFindUniqueArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PostFindUniqueArgs>(args: SelectSubset<T, PostFindUniqueArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Post that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PostFindUniqueOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PostFindUniqueOrThrowArgs>(args: SelectSubset<T, PostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PostFindFirstArgs>(args?: SelectSubset<T, PostFindFirstArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PostFindFirstOrThrowArgs>(args?: SelectSubset<T, PostFindFirstOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Posts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Posts
     * const posts = await prisma.post.findMany()
     * 
     * // Get first 10 Posts
     * const posts = await prisma.post.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const postWithIdOnly = await prisma.post.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PostFindManyArgs>(args?: SelectSubset<T, PostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Post.
     * @param {PostCreateArgs} args - Arguments to create a Post.
     * @example
     * // Create one Post
     * const Post = await prisma.post.create({
     *   data: {
     *     // ... data to create a Post
     *   }
     * })
     * 
     */
    create<T extends PostCreateArgs>(args: SelectSubset<T, PostCreateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Posts.
     * @param {PostCreateManyArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PostCreateManyArgs>(args?: SelectSubset<T, PostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Posts and returns the data saved in the database.
     * @param {PostCreateManyAndReturnArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PostCreateManyAndReturnArgs>(args?: SelectSubset<T, PostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Post.
     * @param {PostDeleteArgs} args - Arguments to delete one Post.
     * @example
     * // Delete one Post
     * const Post = await prisma.post.delete({
     *   where: {
     *     // ... filter to delete one Post
     *   }
     * })
     * 
     */
    delete<T extends PostDeleteArgs>(args: SelectSubset<T, PostDeleteArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Post.
     * @param {PostUpdateArgs} args - Arguments to update one Post.
     * @example
     * // Update one Post
     * const post = await prisma.post.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PostUpdateArgs>(args: SelectSubset<T, PostUpdateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Posts.
     * @param {PostDeleteManyArgs} args - Arguments to filter Posts to delete.
     * @example
     * // Delete a few Posts
     * const { count } = await prisma.post.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PostDeleteManyArgs>(args?: SelectSubset<T, PostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PostUpdateManyArgs>(args: SelectSubset<T, PostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts and returns the data updated in the database.
     * @param {PostUpdateManyAndReturnArgs} args - Arguments to update many Posts.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PostUpdateManyAndReturnArgs>(args: SelectSubset<T, PostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Post.
     * @param {PostUpsertArgs} args - Arguments to update or create a Post.
     * @example
     * // Update or create a Post
     * const post = await prisma.post.upsert({
     *   create: {
     *     // ... data to create a Post
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Post we want to update
     *   }
     * })
     */
    upsert<T extends PostUpsertArgs>(args: SelectSubset<T, PostUpsertArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostCountArgs} args - Arguments to filter Posts to count.
     * @example
     * // Count the number of Posts
     * const count = await prisma.post.count({
     *   where: {
     *     // ... the filter for the Posts we want to count
     *   }
     * })
    **/
    count<T extends PostCountArgs>(
      args?: Subset<T, PostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PostAggregateArgs>(args: Subset<T, PostAggregateArgs>): Prisma.PrismaPromise<GetPostAggregateType<T>>

    /**
     * Group by Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PostGroupByArgs['orderBy'] }
        : { orderBy?: PostGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Post model
   */
  readonly fields: PostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Post.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    createdBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Post model
   */
  interface PostFieldRefs {
    readonly id: FieldRef<"Post", 'Int'>
    readonly name: FieldRef<"Post", 'String'>
    readonly createdAt: FieldRef<"Post", 'DateTime'>
    readonly updatedAt: FieldRef<"Post", 'DateTime'>
    readonly createdById: FieldRef<"Post", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Post findUnique
   */
  export type PostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findUniqueOrThrow
   */
  export type PostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findFirst
   */
  export type PostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findFirstOrThrow
   */
  export type PostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findMany
   */
  export type PostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Posts to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post create
   */
  export type PostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to create a Post.
     */
    data: XOR<PostCreateInput, PostUncheckedCreateInput>
  }

  /**
   * Post createMany
   */
  export type PostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Post createManyAndReturn
   */
  export type PostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post update
   */
  export type PostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to update a Post.
     */
    data: XOR<PostUpdateInput, PostUncheckedUpdateInput>
    /**
     * Choose, which Post to update.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post updateMany
   */
  export type PostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
  }

  /**
   * Post updateManyAndReturn
   */
  export type PostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post upsert
   */
  export type PostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The filter to search for the Post to update in case it exists.
     */
    where: PostWhereUniqueInput
    /**
     * In case the Post found by the `where` argument doesn't exist, create a new Post with this data.
     */
    create: XOR<PostCreateInput, PostUncheckedCreateInput>
    /**
     * In case the Post was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PostUpdateInput, PostUncheckedUpdateInput>
  }

  /**
   * Post delete
   */
  export type PostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter which Post to delete.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post deleteMany
   */
  export type PostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Posts to delete
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to delete.
     */
    limit?: number
  }

  /**
   * Post without action
   */
  export type PostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
  }


  /**
   * Model Account
   */

  export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  export type AccountAvgAggregateOutputType = {
    expires_at: number | null
    refresh_token_expires_in: number | null
  }

  export type AccountSumAggregateOutputType = {
    expires_at: number | null
    refresh_token_expires_in: number | null
  }

  export type AccountMinAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
  }

  export type AccountMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
  }

  export type AccountCountAggregateOutputType = {
    id: number
    userId: number
    type: number
    provider: number
    providerAccountId: number
    refresh_token: number
    access_token: number
    expires_at: number
    token_type: number
    scope: number
    id_token: number
    session_state: number
    refresh_token_expires_in: number
    _all: number
  }


  export type AccountAvgAggregateInputType = {
    expires_at?: true
    refresh_token_expires_in?: true
  }

  export type AccountSumAggregateInputType = {
    expires_at?: true
    refresh_token_expires_in?: true
  }

  export type AccountMinAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
  }

  export type AccountMaxAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
  }

  export type AccountCountAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
    _all?: true
  }

  export type AccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Account to aggregate.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Accounts
    **/
    _count?: true | AccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccountMaxAggregateInputType
  }

  export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount[P]>
      : GetScalarType<T[P], AggregateAccount[P]>
  }




  export type AccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithAggregationInput | AccountOrderByWithAggregationInput[]
    by: AccountScalarFieldEnum[] | AccountScalarFieldEnum
    having?: AccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountCountAggregateInputType | true
    _avg?: AccountAvgAggregateInputType
    _sum?: AccountSumAggregateInputType
    _min?: AccountMinAggregateInputType
    _max?: AccountMaxAggregateInputType
  }

  export type AccountGroupByOutputType = {
    id: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  type GetAccountGroupByPayload<T extends AccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountGroupByOutputType[P]>
            : GetScalarType<T[P], AccountGroupByOutputType[P]>
        }
      >
    >


  export type AccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectScalar = {
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
  }

  export type AccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "type" | "provider" | "providerAccountId" | "refresh_token" | "access_token" | "expires_at" | "token_type" | "scope" | "id_token" | "session_state" | "refresh_token_expires_in", ExtArgs["result"]["account"]>
  export type AccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Account"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      type: string
      provider: string
      providerAccountId: string
      refresh_token: string | null
      access_token: string | null
      expires_at: number | null
      token_type: string | null
      scope: string | null
      id_token: string | null
      session_state: string | null
      refresh_token_expires_in: number | null
    }, ExtArgs["result"]["account"]>
    composites: {}
  }

  type AccountGetPayload<S extends boolean | null | undefined | AccountDefaultArgs> = $Result.GetResult<Prisma.$AccountPayload, S>

  type AccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountCountAggregateInputType | true
    }

  export interface AccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Account'], meta: { name: 'Account' } }
    /**
     * Find zero or one Account that matches the filter.
     * @param {AccountFindUniqueArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountFindUniqueArgs>(args: SelectSubset<T, AccountFindUniqueArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountFindUniqueOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountFindFirstArgs>(args?: SelectSubset<T, AccountFindFirstArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Accounts
     * const accounts = await prisma.account.findMany()
     * 
     * // Get first 10 Accounts
     * const accounts = await prisma.account.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accountWithIdOnly = await prisma.account.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccountFindManyArgs>(args?: SelectSubset<T, AccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account.
     * @param {AccountCreateArgs} args - Arguments to create a Account.
     * @example
     * // Create one Account
     * const Account = await prisma.account.create({
     *   data: {
     *     // ... data to create a Account
     *   }
     * })
     * 
     */
    create<T extends AccountCreateArgs>(args: SelectSubset<T, AccountCreateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Accounts.
     * @param {AccountCreateManyArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccountCreateManyArgs>(args?: SelectSubset<T, AccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Accounts and returns the data saved in the database.
     * @param {AccountCreateManyAndReturnArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccountCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Account.
     * @param {AccountDeleteArgs} args - Arguments to delete one Account.
     * @example
     * // Delete one Account
     * const Account = await prisma.account.delete({
     *   where: {
     *     // ... filter to delete one Account
     *   }
     * })
     * 
     */
    delete<T extends AccountDeleteArgs>(args: SelectSubset<T, AccountDeleteArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account.
     * @param {AccountUpdateArgs} args - Arguments to update one Account.
     * @example
     * // Update one Account
     * const account = await prisma.account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccountUpdateArgs>(args: SelectSubset<T, AccountUpdateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Accounts.
     * @param {AccountDeleteManyArgs} args - Arguments to filter Accounts to delete.
     * @example
     * // Delete a few Accounts
     * const { count } = await prisma.account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccountDeleteManyArgs>(args?: SelectSubset<T, AccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccountUpdateManyArgs>(args: SelectSubset<T, AccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts and returns the data updated in the database.
     * @param {AccountUpdateManyAndReturnArgs} args - Arguments to update many Accounts.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AccountUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Account.
     * @param {AccountUpsertArgs} args - Arguments to update or create a Account.
     * @example
     * // Update or create a Account
     * const account = await prisma.account.upsert({
     *   create: {
     *     // ... data to create a Account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account we want to update
     *   }
     * })
     */
    upsert<T extends AccountUpsertArgs>(args: SelectSubset<T, AccountUpsertArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountCountArgs} args - Arguments to filter Accounts to count.
     * @example
     * // Count the number of Accounts
     * const count = await prisma.account.count({
     *   where: {
     *     // ... the filter for the Accounts we want to count
     *   }
     * })
    **/
    count<T extends AccountCountArgs>(
      args?: Subset<T, AccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccountAggregateArgs>(args: Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>

    /**
     * Group by Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountGroupByArgs['orderBy'] }
        : { orderBy?: AccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Account model
   */
  readonly fields: AccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Account model
   */
  interface AccountFieldRefs {
    readonly id: FieldRef<"Account", 'String'>
    readonly userId: FieldRef<"Account", 'String'>
    readonly type: FieldRef<"Account", 'String'>
    readonly provider: FieldRef<"Account", 'String'>
    readonly providerAccountId: FieldRef<"Account", 'String'>
    readonly refresh_token: FieldRef<"Account", 'String'>
    readonly access_token: FieldRef<"Account", 'String'>
    readonly expires_at: FieldRef<"Account", 'Int'>
    readonly token_type: FieldRef<"Account", 'String'>
    readonly scope: FieldRef<"Account", 'String'>
    readonly id_token: FieldRef<"Account", 'String'>
    readonly session_state: FieldRef<"Account", 'String'>
    readonly refresh_token_expires_in: FieldRef<"Account", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Account findUnique
   */
  export type AccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findUniqueOrThrow
   */
  export type AccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findFirst
   */
  export type AccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findFirstOrThrow
   */
  export type AccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findMany
   */
  export type AccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Accounts to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account create
   */
  export type AccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to create a Account.
     */
    data: XOR<AccountCreateInput, AccountUncheckedCreateInput>
  }

  /**
   * Account createMany
   */
  export type AccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account createManyAndReturn
   */
  export type AccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account update
   */
  export type AccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to update a Account.
     */
    data: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
    /**
     * Choose, which Account to update.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account updateMany
   */
  export type AccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account updateManyAndReturn
   */
  export type AccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account upsert
   */
  export type AccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The filter to search for the Account to update in case it exists.
     */
    where: AccountWhereUniqueInput
    /**
     * In case the Account found by the `where` argument doesn't exist, create a new Account with this data.
     */
    create: XOR<AccountCreateInput, AccountUncheckedCreateInput>
    /**
     * In case the Account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
  }

  /**
   * Account delete
   */
  export type AccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter which Account to delete.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account deleteMany
   */
  export type AccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Accounts to delete
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to delete.
     */
    limit?: number
  }

  /**
   * Account without action
   */
  export type AccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    sessionToken: number
    userId: number
    expires: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    sessionToken: string
    userId: string
    expires: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sessionToken" | "userId" | "expires", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sessionToken: string
      userId: string
      expires: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly sessionToken: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
    readonly expires: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    mstUserId: string | null
    mstUserLinkSkippedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    mstUserId: string | null
    mstUserLinkSkippedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    emailVerified: number
    image: number
    mstUserId: number
    mstUserLinkSkippedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    mstUserId?: true
    mstUserLinkSkippedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    mstUserId?: true
    mstUserLinkSkippedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    mstUserId?: true
    mstUserLinkSkippedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    mstUserId: string | null
    mstUserLinkSkippedAt: Date | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    mstUserId?: boolean
    mstUserLinkSkippedAt?: boolean
    mstUser?: boolean | User$mstUserArgs<ExtArgs>
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    posts?: boolean | User$postsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    mstUserId?: boolean
    mstUserLinkSkippedAt?: boolean
    mstUser?: boolean | User$mstUserArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    mstUserId?: boolean
    mstUserLinkSkippedAt?: boolean
    mstUser?: boolean | User$mstUserArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    mstUserId?: boolean
    mstUserLinkSkippedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "emailVerified" | "image" | "mstUserId" | "mstUserLinkSkippedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstUser?: boolean | User$mstUserArgs<ExtArgs>
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    posts?: boolean | User$postsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstUser?: boolean | User$mstUserArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mstUser?: boolean | User$mstUserArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      mstUser: Prisma.$MstUserPayload<ExtArgs> | null
      accounts: Prisma.$AccountPayload<ExtArgs>[]
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      posts: Prisma.$PostPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string | null
      email: string | null
      emailVerified: Date | null
      image: string | null
      /**
       * รหัสผู้ใช้ใน MST_USER — ระบุว่า login นี้คือใครในโดเมน
       */
      mstUserId: string | null
      /**
       * ผู้ใช้กด Skip ระหว่าง onboarding — ไม่บังคับหน้าเลือกอีก แต่ยังไม่มี mstUserId
       */
      mstUserLinkSkippedAt: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mstUser<T extends User$mstUserArgs<ExtArgs> = {}>(args?: Subset<T, User$mstUserArgs<ExtArgs>>): Prisma__MstUserClient<$Result.GetResult<Prisma.$MstUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    accounts<T extends User$accountsArgs<ExtArgs> = {}>(args?: Subset<T, User$accountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    posts<T extends User$postsArgs<ExtArgs> = {}>(args?: Subset<T, User$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly emailVerified: FieldRef<"User", 'DateTime'>
    readonly image: FieldRef<"User", 'String'>
    readonly mstUserId: FieldRef<"User", 'String'>
    readonly mstUserLinkSkippedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data?: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.mstUser
   */
  export type User$mstUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MstUser
     */
    select?: MstUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MstUser
     */
    omit?: MstUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MstUserInclude<ExtArgs> | null
    where?: MstUserWhereInput
  }

  /**
   * User.accounts
   */
  export type User$accountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    cursor?: AccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.posts
   */
  export type User$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    cursor?: PostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model VerificationToken
   */

  export type AggregateVerificationToken = {
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  export type VerificationTokenMinAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenMaxAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenCountAggregateOutputType = {
    identifier: number
    token: number
    expires: number
    _all: number
  }


  export type VerificationTokenMinAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenMaxAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenCountAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
    _all?: true
  }

  export type VerificationTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationToken to aggregate.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VerificationTokens
    **/
    _count?: true | VerificationTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VerificationTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type GetVerificationTokenAggregateType<T extends VerificationTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateVerificationToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVerificationToken[P]>
      : GetScalarType<T[P], AggregateVerificationToken[P]>
  }




  export type VerificationTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationTokenWhereInput
    orderBy?: VerificationTokenOrderByWithAggregationInput | VerificationTokenOrderByWithAggregationInput[]
    by: VerificationTokenScalarFieldEnum[] | VerificationTokenScalarFieldEnum
    having?: VerificationTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VerificationTokenCountAggregateInputType | true
    _min?: VerificationTokenMinAggregateInputType
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type VerificationTokenGroupByOutputType = {
    identifier: string
    token: string
    expires: Date
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  type GetVerificationTokenGroupByPayload<T extends VerificationTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VerificationTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VerificationTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
            : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
        }
      >
    >


  export type VerificationTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectScalar = {
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }

  export type VerificationTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"identifier" | "token" | "expires", ExtArgs["result"]["verificationToken"]>

  export type $VerificationTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VerificationToken"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      identifier: string
      token: string
      expires: Date
    }, ExtArgs["result"]["verificationToken"]>
    composites: {}
  }

  type VerificationTokenGetPayload<S extends boolean | null | undefined | VerificationTokenDefaultArgs> = $Result.GetResult<Prisma.$VerificationTokenPayload, S>

  type VerificationTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VerificationTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VerificationTokenCountAggregateInputType | true
    }

  export interface VerificationTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VerificationToken'], meta: { name: 'VerificationToken' } }
    /**
     * Find zero or one VerificationToken that matches the filter.
     * @param {VerificationTokenFindUniqueArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VerificationTokenFindUniqueArgs>(args: SelectSubset<T, VerificationTokenFindUniqueArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VerificationToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VerificationTokenFindUniqueOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VerificationTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, VerificationTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VerificationTokenFindFirstArgs>(args?: SelectSubset<T, VerificationTokenFindFirstArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VerificationTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, VerificationTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VerificationTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany()
     * 
     * // Get first 10 VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany({ take: 10 })
     * 
     * // Only select the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.findMany({ select: { identifier: true } })
     * 
     */
    findMany<T extends VerificationTokenFindManyArgs>(args?: SelectSubset<T, VerificationTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VerificationToken.
     * @param {VerificationTokenCreateArgs} args - Arguments to create a VerificationToken.
     * @example
     * // Create one VerificationToken
     * const VerificationToken = await prisma.verificationToken.create({
     *   data: {
     *     // ... data to create a VerificationToken
     *   }
     * })
     * 
     */
    create<T extends VerificationTokenCreateArgs>(args: SelectSubset<T, VerificationTokenCreateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VerificationTokens.
     * @param {VerificationTokenCreateManyArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VerificationTokenCreateManyArgs>(args?: SelectSubset<T, VerificationTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VerificationTokens and returns the data saved in the database.
     * @param {VerificationTokenCreateManyAndReturnArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.createManyAndReturn({
     *   select: { identifier: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VerificationTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, VerificationTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VerificationToken.
     * @param {VerificationTokenDeleteArgs} args - Arguments to delete one VerificationToken.
     * @example
     * // Delete one VerificationToken
     * const VerificationToken = await prisma.verificationToken.delete({
     *   where: {
     *     // ... filter to delete one VerificationToken
     *   }
     * })
     * 
     */
    delete<T extends VerificationTokenDeleteArgs>(args: SelectSubset<T, VerificationTokenDeleteArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VerificationToken.
     * @param {VerificationTokenUpdateArgs} args - Arguments to update one VerificationToken.
     * @example
     * // Update one VerificationToken
     * const verificationToken = await prisma.verificationToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VerificationTokenUpdateArgs>(args: SelectSubset<T, VerificationTokenUpdateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VerificationTokens.
     * @param {VerificationTokenDeleteManyArgs} args - Arguments to filter VerificationTokens to delete.
     * @example
     * // Delete a few VerificationTokens
     * const { count } = await prisma.verificationToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VerificationTokenDeleteManyArgs>(args?: SelectSubset<T, VerificationTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VerificationTokenUpdateManyArgs>(args: SelectSubset<T, VerificationTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens and returns the data updated in the database.
     * @param {VerificationTokenUpdateManyAndReturnArgs} args - Arguments to update many VerificationTokens.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.updateManyAndReturn({
     *   select: { identifier: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VerificationTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, VerificationTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VerificationToken.
     * @param {VerificationTokenUpsertArgs} args - Arguments to update or create a VerificationToken.
     * @example
     * // Update or create a VerificationToken
     * const verificationToken = await prisma.verificationToken.upsert({
     *   create: {
     *     // ... data to create a VerificationToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VerificationToken we want to update
     *   }
     * })
     */
    upsert<T extends VerificationTokenUpsertArgs>(args: SelectSubset<T, VerificationTokenUpsertArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenCountArgs} args - Arguments to filter VerificationTokens to count.
     * @example
     * // Count the number of VerificationTokens
     * const count = await prisma.verificationToken.count({
     *   where: {
     *     // ... the filter for the VerificationTokens we want to count
     *   }
     * })
    **/
    count<T extends VerificationTokenCountArgs>(
      args?: Subset<T, VerificationTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VerificationTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VerificationTokenAggregateArgs>(args: Subset<T, VerificationTokenAggregateArgs>): Prisma.PrismaPromise<GetVerificationTokenAggregateType<T>>

    /**
     * Group by VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VerificationTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VerificationTokenGroupByArgs['orderBy'] }
        : { orderBy?: VerificationTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VerificationTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificationTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VerificationToken model
   */
  readonly fields: VerificationTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VerificationToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VerificationTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VerificationToken model
   */
  interface VerificationTokenFieldRefs {
    readonly identifier: FieldRef<"VerificationToken", 'String'>
    readonly token: FieldRef<"VerificationToken", 'String'>
    readonly expires: FieldRef<"VerificationToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VerificationToken findUnique
   */
  export type VerificationTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findUniqueOrThrow
   */
  export type VerificationTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findFirst
   */
  export type VerificationTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findFirstOrThrow
   */
  export type VerificationTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findMany
   */
  export type VerificationTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationTokens to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken create
   */
  export type VerificationTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to create a VerificationToken.
     */
    data: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
  }

  /**
   * VerificationToken createMany
   */
  export type VerificationTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken createManyAndReturn
   */
  export type VerificationTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken update
   */
  export type VerificationTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to update a VerificationToken.
     */
    data: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
    /**
     * Choose, which VerificationToken to update.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken updateMany
   */
  export type VerificationTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken updateManyAndReturn
   */
  export type VerificationTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken upsert
   */
  export type VerificationTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The filter to search for the VerificationToken to update in case it exists.
     */
    where: VerificationTokenWhereUniqueInput
    /**
     * In case the VerificationToken found by the `where` argument doesn't exist, create a new VerificationToken with this data.
     */
    create: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
    /**
     * In case the VerificationToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
  }

  /**
   * VerificationToken delete
   */
  export type VerificationTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter which VerificationToken to delete.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken deleteMany
   */
  export type VerificationTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationTokens to delete
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to delete.
     */
    limit?: number
  }

  /**
   * VerificationToken without action
   */
  export type VerificationTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const MstTeamScalarFieldEnum: {
    id: 'id',
    teamName: 'teamName',
    ownerName: 'ownerName',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MstTeamScalarFieldEnum = (typeof MstTeamScalarFieldEnum)[keyof typeof MstTeamScalarFieldEnum]


  export const MstUserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    role: 'role',
    company: 'company',
    status: 'status',
    profilePictureUrl: 'profilePictureUrl',
    mstTeamId: 'mstTeamId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MstUserScalarFieldEnum = (typeof MstUserScalarFieldEnum)[keyof typeof MstUserScalarFieldEnum]


  export const MstSpaceScalarFieldEnum: {
    id: 'id',
    name: 'name',
    key: 'key',
    owner: 'owner',
    status: 'status',
    mstTeamId: 'mstTeamId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MstSpaceScalarFieldEnum = (typeof MstSpaceScalarFieldEnum)[keyof typeof MstSpaceScalarFieldEnum]


  export const MstTaskScalarFieldEnum: {
    id: 'id',
    taskName: 'taskName',
    assignee: 'assignee',
    assigneeId: 'assigneeId',
    spaceId: 'spaceId',
    startDate: 'startDate',
    dueDate: 'dueDate',
    priority: 'priority',
    status: 'status',
    actualPoint: 'actualPoint',
    estimatePoint: 'estimatePoint',
    timeTrackedMs: 'timeTrackedMs',
    url: 'url',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MstTaskScalarFieldEnum = (typeof MstTaskScalarFieldEnum)[keyof typeof MstTaskScalarFieldEnum]


  export const MstTaskAssigneeScalarFieldEnum: {
    id: 'id',
    taskId: 'taskId',
    assigneeId: 'assigneeId',
    assigneeName: 'assigneeName',
    spaceId: 'spaceId',
    spaceName: 'spaceName',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MstTaskAssigneeScalarFieldEnum = (typeof MstTaskAssigneeScalarFieldEnum)[keyof typeof MstTaskAssigneeScalarFieldEnum]


  export const MstIntScalarFieldEnum: {
    id: 'id',
    pulledAt: 'pulledAt',
    userId: 'userId',
    userName: 'userName',
    spaceId: 'spaceId',
    spaceName: 'spaceName',
    month: 'month',
    year: 'year',
    recordCount: 'recordCount',
    note: 'note'
  };

  export type MstIntScalarFieldEnum = (typeof MstIntScalarFieldEnum)[keyof typeof MstIntScalarFieldEnum]


  export const PostScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdById: 'createdById'
  };

  export type PostScalarFieldEnum = (typeof PostScalarFieldEnum)[keyof typeof PostScalarFieldEnum]


  export const AccountScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    type: 'type',
    provider: 'provider',
    providerAccountId: 'providerAccountId',
    refresh_token: 'refresh_token',
    access_token: 'access_token',
    expires_at: 'expires_at',
    token_type: 'token_type',
    scope: 'scope',
    id_token: 'id_token',
    session_state: 'session_state',
    refresh_token_expires_in: 'refresh_token_expires_in'
  };

  export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    sessionToken: 'sessionToken',
    userId: 'userId',
    expires: 'expires'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    emailVerified: 'emailVerified',
    image: 'image',
    mstUserId: 'mstUserId',
    mstUserLinkSkippedAt: 'mstUserLinkSkippedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VerificationTokenScalarFieldEnum: {
    identifier: 'identifier',
    token: 'token',
    expires: 'expires'
  };

  export type VerificationTokenScalarFieldEnum = (typeof VerificationTokenScalarFieldEnum)[keyof typeof VerificationTokenScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type MstTeamWhereInput = {
    AND?: MstTeamWhereInput | MstTeamWhereInput[]
    OR?: MstTeamWhereInput[]
    NOT?: MstTeamWhereInput | MstTeamWhereInput[]
    id?: IntFilter<"MstTeam"> | number
    teamName?: StringFilter<"MstTeam"> | string
    ownerName?: StringNullableFilter<"MstTeam"> | string | null
    createdAt?: DateTimeFilter<"MstTeam"> | Date | string
    updatedAt?: DateTimeFilter<"MstTeam"> | Date | string
    users?: MstUserListRelationFilter
    spaces?: MstSpaceListRelationFilter
  }

  export type MstTeamOrderByWithRelationInput = {
    id?: SortOrder
    teamName?: SortOrder
    ownerName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    users?: MstUserOrderByRelationAggregateInput
    spaces?: MstSpaceOrderByRelationAggregateInput
  }

  export type MstTeamWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: MstTeamWhereInput | MstTeamWhereInput[]
    OR?: MstTeamWhereInput[]
    NOT?: MstTeamWhereInput | MstTeamWhereInput[]
    teamName?: StringFilter<"MstTeam"> | string
    ownerName?: StringNullableFilter<"MstTeam"> | string | null
    createdAt?: DateTimeFilter<"MstTeam"> | Date | string
    updatedAt?: DateTimeFilter<"MstTeam"> | Date | string
    users?: MstUserListRelationFilter
    spaces?: MstSpaceListRelationFilter
  }, "id">

  export type MstTeamOrderByWithAggregationInput = {
    id?: SortOrder
    teamName?: SortOrder
    ownerName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MstTeamCountOrderByAggregateInput
    _avg?: MstTeamAvgOrderByAggregateInput
    _max?: MstTeamMaxOrderByAggregateInput
    _min?: MstTeamMinOrderByAggregateInput
    _sum?: MstTeamSumOrderByAggregateInput
  }

  export type MstTeamScalarWhereWithAggregatesInput = {
    AND?: MstTeamScalarWhereWithAggregatesInput | MstTeamScalarWhereWithAggregatesInput[]
    OR?: MstTeamScalarWhereWithAggregatesInput[]
    NOT?: MstTeamScalarWhereWithAggregatesInput | MstTeamScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MstTeam"> | number
    teamName?: StringWithAggregatesFilter<"MstTeam"> | string
    ownerName?: StringNullableWithAggregatesFilter<"MstTeam"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MstTeam"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MstTeam"> | Date | string
  }

  export type MstUserWhereInput = {
    AND?: MstUserWhereInput | MstUserWhereInput[]
    OR?: MstUserWhereInput[]
    NOT?: MstUserWhereInput | MstUserWhereInput[]
    id?: StringFilter<"MstUser"> | string
    name?: StringFilter<"MstUser"> | string
    role?: StringNullableFilter<"MstUser"> | string | null
    company?: StringNullableFilter<"MstUser"> | string | null
    status?: StringFilter<"MstUser"> | string
    profilePictureUrl?: StringNullableFilter<"MstUser"> | string | null
    mstTeamId?: IntNullableFilter<"MstUser"> | number | null
    createdAt?: DateTimeFilter<"MstUser"> | Date | string
    updatedAt?: DateTimeFilter<"MstUser"> | Date | string
    mstTeam?: XOR<MstTeamNullableScalarRelationFilter, MstTeamWhereInput> | null
    linkedAuthUser?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    tasks?: MstTaskListRelationFilter
    ints?: MstIntListRelationFilter
  }

  export type MstUserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    role?: SortOrderInput | SortOrder
    company?: SortOrderInput | SortOrder
    status?: SortOrder
    profilePictureUrl?: SortOrderInput | SortOrder
    mstTeamId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mstTeam?: MstTeamOrderByWithRelationInput
    linkedAuthUser?: UserOrderByWithRelationInput
    tasks?: MstTaskOrderByRelationAggregateInput
    ints?: MstIntOrderByRelationAggregateInput
  }

  export type MstUserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MstUserWhereInput | MstUserWhereInput[]
    OR?: MstUserWhereInput[]
    NOT?: MstUserWhereInput | MstUserWhereInput[]
    name?: StringFilter<"MstUser"> | string
    role?: StringNullableFilter<"MstUser"> | string | null
    company?: StringNullableFilter<"MstUser"> | string | null
    status?: StringFilter<"MstUser"> | string
    profilePictureUrl?: StringNullableFilter<"MstUser"> | string | null
    mstTeamId?: IntNullableFilter<"MstUser"> | number | null
    createdAt?: DateTimeFilter<"MstUser"> | Date | string
    updatedAt?: DateTimeFilter<"MstUser"> | Date | string
    mstTeam?: XOR<MstTeamNullableScalarRelationFilter, MstTeamWhereInput> | null
    linkedAuthUser?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    tasks?: MstTaskListRelationFilter
    ints?: MstIntListRelationFilter
  }, "id">

  export type MstUserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    role?: SortOrderInput | SortOrder
    company?: SortOrderInput | SortOrder
    status?: SortOrder
    profilePictureUrl?: SortOrderInput | SortOrder
    mstTeamId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MstUserCountOrderByAggregateInput
    _avg?: MstUserAvgOrderByAggregateInput
    _max?: MstUserMaxOrderByAggregateInput
    _min?: MstUserMinOrderByAggregateInput
    _sum?: MstUserSumOrderByAggregateInput
  }

  export type MstUserScalarWhereWithAggregatesInput = {
    AND?: MstUserScalarWhereWithAggregatesInput | MstUserScalarWhereWithAggregatesInput[]
    OR?: MstUserScalarWhereWithAggregatesInput[]
    NOT?: MstUserScalarWhereWithAggregatesInput | MstUserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MstUser"> | string
    name?: StringWithAggregatesFilter<"MstUser"> | string
    role?: StringNullableWithAggregatesFilter<"MstUser"> | string | null
    company?: StringNullableWithAggregatesFilter<"MstUser"> | string | null
    status?: StringWithAggregatesFilter<"MstUser"> | string
    profilePictureUrl?: StringNullableWithAggregatesFilter<"MstUser"> | string | null
    mstTeamId?: IntNullableWithAggregatesFilter<"MstUser"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"MstUser"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MstUser"> | Date | string
  }

  export type MstSpaceWhereInput = {
    AND?: MstSpaceWhereInput | MstSpaceWhereInput[]
    OR?: MstSpaceWhereInput[]
    NOT?: MstSpaceWhereInput | MstSpaceWhereInput[]
    id?: StringFilter<"MstSpace"> | string
    name?: StringFilter<"MstSpace"> | string
    key?: StringNullableFilter<"MstSpace"> | string | null
    owner?: StringNullableFilter<"MstSpace"> | string | null
    status?: StringFilter<"MstSpace"> | string
    mstTeamId?: IntNullableFilter<"MstSpace"> | number | null
    createdAt?: DateTimeFilter<"MstSpace"> | Date | string
    updatedAt?: DateTimeFilter<"MstSpace"> | Date | string
    mstTeam?: XOR<MstTeamNullableScalarRelationFilter, MstTeamWhereInput> | null
    tasks?: MstTaskListRelationFilter
    ints?: MstIntListRelationFilter
  }

  export type MstSpaceOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    key?: SortOrderInput | SortOrder
    owner?: SortOrderInput | SortOrder
    status?: SortOrder
    mstTeamId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mstTeam?: MstTeamOrderByWithRelationInput
    tasks?: MstTaskOrderByRelationAggregateInput
    ints?: MstIntOrderByRelationAggregateInput
  }

  export type MstSpaceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MstSpaceWhereInput | MstSpaceWhereInput[]
    OR?: MstSpaceWhereInput[]
    NOT?: MstSpaceWhereInput | MstSpaceWhereInput[]
    name?: StringFilter<"MstSpace"> | string
    key?: StringNullableFilter<"MstSpace"> | string | null
    owner?: StringNullableFilter<"MstSpace"> | string | null
    status?: StringFilter<"MstSpace"> | string
    mstTeamId?: IntNullableFilter<"MstSpace"> | number | null
    createdAt?: DateTimeFilter<"MstSpace"> | Date | string
    updatedAt?: DateTimeFilter<"MstSpace"> | Date | string
    mstTeam?: XOR<MstTeamNullableScalarRelationFilter, MstTeamWhereInput> | null
    tasks?: MstTaskListRelationFilter
    ints?: MstIntListRelationFilter
  }, "id">

  export type MstSpaceOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    key?: SortOrderInput | SortOrder
    owner?: SortOrderInput | SortOrder
    status?: SortOrder
    mstTeamId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MstSpaceCountOrderByAggregateInput
    _avg?: MstSpaceAvgOrderByAggregateInput
    _max?: MstSpaceMaxOrderByAggregateInput
    _min?: MstSpaceMinOrderByAggregateInput
    _sum?: MstSpaceSumOrderByAggregateInput
  }

  export type MstSpaceScalarWhereWithAggregatesInput = {
    AND?: MstSpaceScalarWhereWithAggregatesInput | MstSpaceScalarWhereWithAggregatesInput[]
    OR?: MstSpaceScalarWhereWithAggregatesInput[]
    NOT?: MstSpaceScalarWhereWithAggregatesInput | MstSpaceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MstSpace"> | string
    name?: StringWithAggregatesFilter<"MstSpace"> | string
    key?: StringNullableWithAggregatesFilter<"MstSpace"> | string | null
    owner?: StringNullableWithAggregatesFilter<"MstSpace"> | string | null
    status?: StringWithAggregatesFilter<"MstSpace"> | string
    mstTeamId?: IntNullableWithAggregatesFilter<"MstSpace"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"MstSpace"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MstSpace"> | Date | string
  }

  export type MstTaskWhereInput = {
    AND?: MstTaskWhereInput | MstTaskWhereInput[]
    OR?: MstTaskWhereInput[]
    NOT?: MstTaskWhereInput | MstTaskWhereInput[]
    id?: StringFilter<"MstTask"> | string
    taskName?: StringFilter<"MstTask"> | string
    assignee?: StringNullableFilter<"MstTask"> | string | null
    assigneeId?: StringNullableFilter<"MstTask"> | string | null
    spaceId?: StringNullableFilter<"MstTask"> | string | null
    startDate?: DateTimeNullableFilter<"MstTask"> | Date | string | null
    dueDate?: DateTimeNullableFilter<"MstTask"> | Date | string | null
    priority?: StringNullableFilter<"MstTask"> | string | null
    status?: StringNullableFilter<"MstTask"> | string | null
    actualPoint?: FloatFilter<"MstTask"> | number
    estimatePoint?: FloatFilter<"MstTask"> | number
    timeTrackedMs?: IntFilter<"MstTask"> | number
    url?: StringNullableFilter<"MstTask"> | string | null
    createdAt?: DateTimeFilter<"MstTask"> | Date | string
    updatedAt?: DateTimeFilter<"MstTask"> | Date | string
    assigneeUser?: XOR<MstUserNullableScalarRelationFilter, MstUserWhereInput> | null
    space?: XOR<MstSpaceNullableScalarRelationFilter, MstSpaceWhereInput> | null
    assignees?: MstTaskAssigneeListRelationFilter
  }

  export type MstTaskOrderByWithRelationInput = {
    id?: SortOrder
    taskName?: SortOrder
    assignee?: SortOrderInput | SortOrder
    assigneeId?: SortOrderInput | SortOrder
    spaceId?: SortOrderInput | SortOrder
    startDate?: SortOrderInput | SortOrder
    dueDate?: SortOrderInput | SortOrder
    priority?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
    url?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    assigneeUser?: MstUserOrderByWithRelationInput
    space?: MstSpaceOrderByWithRelationInput
    assignees?: MstTaskAssigneeOrderByRelationAggregateInput
  }

  export type MstTaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MstTaskWhereInput | MstTaskWhereInput[]
    OR?: MstTaskWhereInput[]
    NOT?: MstTaskWhereInput | MstTaskWhereInput[]
    taskName?: StringFilter<"MstTask"> | string
    assignee?: StringNullableFilter<"MstTask"> | string | null
    assigneeId?: StringNullableFilter<"MstTask"> | string | null
    spaceId?: StringNullableFilter<"MstTask"> | string | null
    startDate?: DateTimeNullableFilter<"MstTask"> | Date | string | null
    dueDate?: DateTimeNullableFilter<"MstTask"> | Date | string | null
    priority?: StringNullableFilter<"MstTask"> | string | null
    status?: StringNullableFilter<"MstTask"> | string | null
    actualPoint?: FloatFilter<"MstTask"> | number
    estimatePoint?: FloatFilter<"MstTask"> | number
    timeTrackedMs?: IntFilter<"MstTask"> | number
    url?: StringNullableFilter<"MstTask"> | string | null
    createdAt?: DateTimeFilter<"MstTask"> | Date | string
    updatedAt?: DateTimeFilter<"MstTask"> | Date | string
    assigneeUser?: XOR<MstUserNullableScalarRelationFilter, MstUserWhereInput> | null
    space?: XOR<MstSpaceNullableScalarRelationFilter, MstSpaceWhereInput> | null
    assignees?: MstTaskAssigneeListRelationFilter
  }, "id">

  export type MstTaskOrderByWithAggregationInput = {
    id?: SortOrder
    taskName?: SortOrder
    assignee?: SortOrderInput | SortOrder
    assigneeId?: SortOrderInput | SortOrder
    spaceId?: SortOrderInput | SortOrder
    startDate?: SortOrderInput | SortOrder
    dueDate?: SortOrderInput | SortOrder
    priority?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
    url?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MstTaskCountOrderByAggregateInput
    _avg?: MstTaskAvgOrderByAggregateInput
    _max?: MstTaskMaxOrderByAggregateInput
    _min?: MstTaskMinOrderByAggregateInput
    _sum?: MstTaskSumOrderByAggregateInput
  }

  export type MstTaskScalarWhereWithAggregatesInput = {
    AND?: MstTaskScalarWhereWithAggregatesInput | MstTaskScalarWhereWithAggregatesInput[]
    OR?: MstTaskScalarWhereWithAggregatesInput[]
    NOT?: MstTaskScalarWhereWithAggregatesInput | MstTaskScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MstTask"> | string
    taskName?: StringWithAggregatesFilter<"MstTask"> | string
    assignee?: StringNullableWithAggregatesFilter<"MstTask"> | string | null
    assigneeId?: StringNullableWithAggregatesFilter<"MstTask"> | string | null
    spaceId?: StringNullableWithAggregatesFilter<"MstTask"> | string | null
    startDate?: DateTimeNullableWithAggregatesFilter<"MstTask"> | Date | string | null
    dueDate?: DateTimeNullableWithAggregatesFilter<"MstTask"> | Date | string | null
    priority?: StringNullableWithAggregatesFilter<"MstTask"> | string | null
    status?: StringNullableWithAggregatesFilter<"MstTask"> | string | null
    actualPoint?: FloatWithAggregatesFilter<"MstTask"> | number
    estimatePoint?: FloatWithAggregatesFilter<"MstTask"> | number
    timeTrackedMs?: IntWithAggregatesFilter<"MstTask"> | number
    url?: StringNullableWithAggregatesFilter<"MstTask"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MstTask"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MstTask"> | Date | string
  }

  export type MstTaskAssigneeWhereInput = {
    AND?: MstTaskAssigneeWhereInput | MstTaskAssigneeWhereInput[]
    OR?: MstTaskAssigneeWhereInput[]
    NOT?: MstTaskAssigneeWhereInput | MstTaskAssigneeWhereInput[]
    id?: StringFilter<"MstTaskAssignee"> | string
    taskId?: StringFilter<"MstTaskAssignee"> | string
    assigneeId?: StringFilter<"MstTaskAssignee"> | string
    assigneeName?: StringNullableFilter<"MstTaskAssignee"> | string | null
    spaceId?: StringNullableFilter<"MstTaskAssignee"> | string | null
    spaceName?: StringNullableFilter<"MstTaskAssignee"> | string | null
    createdAt?: DateTimeFilter<"MstTaskAssignee"> | Date | string
    updatedAt?: DateTimeFilter<"MstTaskAssignee"> | Date | string
    task?: XOR<MstTaskScalarRelationFilter, MstTaskWhereInput>
  }

  export type MstTaskAssigneeOrderByWithRelationInput = {
    id?: SortOrder
    taskId?: SortOrder
    assigneeId?: SortOrder
    assigneeName?: SortOrderInput | SortOrder
    spaceId?: SortOrderInput | SortOrder
    spaceName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    task?: MstTaskOrderByWithRelationInput
  }

  export type MstTaskAssigneeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    taskId_assigneeId?: MstTaskAssigneeTaskIdAssigneeIdCompoundUniqueInput
    AND?: MstTaskAssigneeWhereInput | MstTaskAssigneeWhereInput[]
    OR?: MstTaskAssigneeWhereInput[]
    NOT?: MstTaskAssigneeWhereInput | MstTaskAssigneeWhereInput[]
    taskId?: StringFilter<"MstTaskAssignee"> | string
    assigneeId?: StringFilter<"MstTaskAssignee"> | string
    assigneeName?: StringNullableFilter<"MstTaskAssignee"> | string | null
    spaceId?: StringNullableFilter<"MstTaskAssignee"> | string | null
    spaceName?: StringNullableFilter<"MstTaskAssignee"> | string | null
    createdAt?: DateTimeFilter<"MstTaskAssignee"> | Date | string
    updatedAt?: DateTimeFilter<"MstTaskAssignee"> | Date | string
    task?: XOR<MstTaskScalarRelationFilter, MstTaskWhereInput>
  }, "id" | "taskId_assigneeId">

  export type MstTaskAssigneeOrderByWithAggregationInput = {
    id?: SortOrder
    taskId?: SortOrder
    assigneeId?: SortOrder
    assigneeName?: SortOrderInput | SortOrder
    spaceId?: SortOrderInput | SortOrder
    spaceName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MstTaskAssigneeCountOrderByAggregateInput
    _max?: MstTaskAssigneeMaxOrderByAggregateInput
    _min?: MstTaskAssigneeMinOrderByAggregateInput
  }

  export type MstTaskAssigneeScalarWhereWithAggregatesInput = {
    AND?: MstTaskAssigneeScalarWhereWithAggregatesInput | MstTaskAssigneeScalarWhereWithAggregatesInput[]
    OR?: MstTaskAssigneeScalarWhereWithAggregatesInput[]
    NOT?: MstTaskAssigneeScalarWhereWithAggregatesInput | MstTaskAssigneeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MstTaskAssignee"> | string
    taskId?: StringWithAggregatesFilter<"MstTaskAssignee"> | string
    assigneeId?: StringWithAggregatesFilter<"MstTaskAssignee"> | string
    assigneeName?: StringNullableWithAggregatesFilter<"MstTaskAssignee"> | string | null
    spaceId?: StringNullableWithAggregatesFilter<"MstTaskAssignee"> | string | null
    spaceName?: StringNullableWithAggregatesFilter<"MstTaskAssignee"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MstTaskAssignee"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MstTaskAssignee"> | Date | string
  }

  export type MstIntWhereInput = {
    AND?: MstIntWhereInput | MstIntWhereInput[]
    OR?: MstIntWhereInput[]
    NOT?: MstIntWhereInput | MstIntWhereInput[]
    id?: IntFilter<"MstInt"> | number
    pulledAt?: DateTimeFilter<"MstInt"> | Date | string
    userId?: StringNullableFilter<"MstInt"> | string | null
    userName?: StringNullableFilter<"MstInt"> | string | null
    spaceId?: StringNullableFilter<"MstInt"> | string | null
    spaceName?: StringNullableFilter<"MstInt"> | string | null
    month?: IntNullableFilter<"MstInt"> | number | null
    year?: IntNullableFilter<"MstInt"> | number | null
    recordCount?: IntNullableFilter<"MstInt"> | number | null
    note?: StringNullableFilter<"MstInt"> | string | null
    user?: XOR<MstUserNullableScalarRelationFilter, MstUserWhereInput> | null
    space?: XOR<MstSpaceNullableScalarRelationFilter, MstSpaceWhereInput> | null
  }

  export type MstIntOrderByWithRelationInput = {
    id?: SortOrder
    pulledAt?: SortOrder
    userId?: SortOrderInput | SortOrder
    userName?: SortOrderInput | SortOrder
    spaceId?: SortOrderInput | SortOrder
    spaceName?: SortOrderInput | SortOrder
    month?: SortOrderInput | SortOrder
    year?: SortOrderInput | SortOrder
    recordCount?: SortOrderInput | SortOrder
    note?: SortOrderInput | SortOrder
    user?: MstUserOrderByWithRelationInput
    space?: MstSpaceOrderByWithRelationInput
  }

  export type MstIntWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: MstIntWhereInput | MstIntWhereInput[]
    OR?: MstIntWhereInput[]
    NOT?: MstIntWhereInput | MstIntWhereInput[]
    pulledAt?: DateTimeFilter<"MstInt"> | Date | string
    userId?: StringNullableFilter<"MstInt"> | string | null
    userName?: StringNullableFilter<"MstInt"> | string | null
    spaceId?: StringNullableFilter<"MstInt"> | string | null
    spaceName?: StringNullableFilter<"MstInt"> | string | null
    month?: IntNullableFilter<"MstInt"> | number | null
    year?: IntNullableFilter<"MstInt"> | number | null
    recordCount?: IntNullableFilter<"MstInt"> | number | null
    note?: StringNullableFilter<"MstInt"> | string | null
    user?: XOR<MstUserNullableScalarRelationFilter, MstUserWhereInput> | null
    space?: XOR<MstSpaceNullableScalarRelationFilter, MstSpaceWhereInput> | null
  }, "id">

  export type MstIntOrderByWithAggregationInput = {
    id?: SortOrder
    pulledAt?: SortOrder
    userId?: SortOrderInput | SortOrder
    userName?: SortOrderInput | SortOrder
    spaceId?: SortOrderInput | SortOrder
    spaceName?: SortOrderInput | SortOrder
    month?: SortOrderInput | SortOrder
    year?: SortOrderInput | SortOrder
    recordCount?: SortOrderInput | SortOrder
    note?: SortOrderInput | SortOrder
    _count?: MstIntCountOrderByAggregateInput
    _avg?: MstIntAvgOrderByAggregateInput
    _max?: MstIntMaxOrderByAggregateInput
    _min?: MstIntMinOrderByAggregateInput
    _sum?: MstIntSumOrderByAggregateInput
  }

  export type MstIntScalarWhereWithAggregatesInput = {
    AND?: MstIntScalarWhereWithAggregatesInput | MstIntScalarWhereWithAggregatesInput[]
    OR?: MstIntScalarWhereWithAggregatesInput[]
    NOT?: MstIntScalarWhereWithAggregatesInput | MstIntScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MstInt"> | number
    pulledAt?: DateTimeWithAggregatesFilter<"MstInt"> | Date | string
    userId?: StringNullableWithAggregatesFilter<"MstInt"> | string | null
    userName?: StringNullableWithAggregatesFilter<"MstInt"> | string | null
    spaceId?: StringNullableWithAggregatesFilter<"MstInt"> | string | null
    spaceName?: StringNullableWithAggregatesFilter<"MstInt"> | string | null
    month?: IntNullableWithAggregatesFilter<"MstInt"> | number | null
    year?: IntNullableWithAggregatesFilter<"MstInt"> | number | null
    recordCount?: IntNullableWithAggregatesFilter<"MstInt"> | number | null
    note?: StringNullableWithAggregatesFilter<"MstInt"> | string | null
  }

  export type PostWhereInput = {
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    id?: IntFilter<"Post"> | number
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type PostOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    createdBy?: UserOrderByWithRelationInput
  }

  export type PostWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type PostOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    _count?: PostCountOrderByAggregateInput
    _avg?: PostAvgOrderByAggregateInput
    _max?: PostMaxOrderByAggregateInput
    _min?: PostMinOrderByAggregateInput
    _sum?: PostSumOrderByAggregateInput
  }

  export type PostScalarWhereWithAggregatesInput = {
    AND?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    OR?: PostScalarWhereWithAggregatesInput[]
    NOT?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Post"> | number
    name?: StringWithAggregatesFilter<"Post"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    createdById?: StringWithAggregatesFilter<"Post"> | string
  }

  export type AccountWhereInput = {
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AccountOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    refresh_token_expires_in?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    provider_providerAccountId?: AccountProviderProviderAccountIdCompoundUniqueInput
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "provider_providerAccountId">

  export type AccountOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    refresh_token_expires_in?: SortOrderInput | SortOrder
    _count?: AccountCountOrderByAggregateInput
    _avg?: AccountAvgOrderByAggregateInput
    _max?: AccountMaxOrderByAggregateInput
    _min?: AccountMinOrderByAggregateInput
    _sum?: AccountSumOrderByAggregateInput
  }

  export type AccountScalarWhereWithAggregatesInput = {
    AND?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    OR?: AccountScalarWhereWithAggregatesInput[]
    NOT?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Account"> | string
    userId?: StringWithAggregatesFilter<"Account"> | string
    type?: StringWithAggregatesFilter<"Account"> | string
    provider?: StringWithAggregatesFilter<"Account"> | string
    providerAccountId?: StringWithAggregatesFilter<"Account"> | string
    refresh_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    access_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    expires_at?: IntNullableWithAggregatesFilter<"Account"> | number | null
    token_type?: StringNullableWithAggregatesFilter<"Account"> | string | null
    scope?: StringNullableWithAggregatesFilter<"Account"> | string | null
    id_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    session_state?: StringNullableWithAggregatesFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableWithAggregatesFilter<"Account"> | number | null
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sessionToken?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "sessionToken">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    sessionToken?: StringWithAggregatesFilter<"Session"> | string
    userId?: StringWithAggregatesFilter<"Session"> | string
    expires?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    mstUserId?: StringNullableFilter<"User"> | string | null
    mstUserLinkSkippedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    mstUser?: XOR<MstUserNullableScalarRelationFilter, MstUserWhereInput> | null
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    posts?: PostListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    mstUserId?: SortOrderInput | SortOrder
    mstUserLinkSkippedAt?: SortOrderInput | SortOrder
    mstUser?: MstUserOrderByWithRelationInput
    accounts?: AccountOrderByRelationAggregateInput
    sessions?: SessionOrderByRelationAggregateInput
    posts?: PostOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    mstUserId?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    mstUserLinkSkippedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    mstUser?: XOR<MstUserNullableScalarRelationFilter, MstUserWhereInput> | null
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    posts?: PostListRelationFilter
  }, "id" | "email" | "mstUserId">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    mstUserId?: SortOrderInput | SortOrder
    mstUserLinkSkippedAt?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    emailVerified?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    image?: StringNullableWithAggregatesFilter<"User"> | string | null
    mstUserId?: StringNullableWithAggregatesFilter<"User"> | string | null
    mstUserLinkSkippedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type VerificationTokenWhereInput = {
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    token?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }

  export type VerificationTokenOrderByWithRelationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenWhereUniqueInput = Prisma.AtLeast<{
    token?: string
    identifier_token?: VerificationTokenIdentifierTokenCompoundUniqueInput
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }, "token" | "identifier_token">

  export type VerificationTokenOrderByWithAggregationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
    _count?: VerificationTokenCountOrderByAggregateInput
    _max?: VerificationTokenMaxOrderByAggregateInput
    _min?: VerificationTokenMinOrderByAggregateInput
  }

  export type VerificationTokenScalarWhereWithAggregatesInput = {
    AND?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    OR?: VerificationTokenScalarWhereWithAggregatesInput[]
    NOT?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    identifier?: StringWithAggregatesFilter<"VerificationToken"> | string
    token?: StringWithAggregatesFilter<"VerificationToken"> | string
    expires?: DateTimeWithAggregatesFilter<"VerificationToken"> | Date | string
  }

  export type MstTeamCreateInput = {
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: MstUserCreateNestedManyWithoutMstTeamInput
    spaces?: MstSpaceCreateNestedManyWithoutMstTeamInput
  }

  export type MstTeamUncheckedCreateInput = {
    id?: number
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: MstUserUncheckedCreateNestedManyWithoutMstTeamInput
    spaces?: MstSpaceUncheckedCreateNestedManyWithoutMstTeamInput
  }

  export type MstTeamUpdateInput = {
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: MstUserUpdateManyWithoutMstTeamNestedInput
    spaces?: MstSpaceUpdateManyWithoutMstTeamNestedInput
  }

  export type MstTeamUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: MstUserUncheckedUpdateManyWithoutMstTeamNestedInput
    spaces?: MstSpaceUncheckedUpdateManyWithoutMstTeamNestedInput
  }

  export type MstTeamCreateManyInput = {
    id?: number
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTeamUpdateManyMutationInput = {
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTeamUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstUserCreateInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutUsersInput
    linkedAuthUser?: UserCreateNestedOneWithoutMstUserInput
    tasks?: MstTaskCreateNestedManyWithoutAssigneeUserInput
    ints?: MstIntCreateNestedManyWithoutUserInput
  }

  export type MstUserUncheckedCreateInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAuthUser?: UserUncheckedCreateNestedOneWithoutMstUserInput
    tasks?: MstTaskUncheckedCreateNestedManyWithoutAssigneeUserInput
    ints?: MstIntUncheckedCreateNestedManyWithoutUserInput
  }

  export type MstUserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutUsersNestedInput
    linkedAuthUser?: UserUpdateOneWithoutMstUserNestedInput
    tasks?: MstTaskUpdateManyWithoutAssigneeUserNestedInput
    ints?: MstIntUpdateManyWithoutUserNestedInput
  }

  export type MstUserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAuthUser?: UserUncheckedUpdateOneWithoutMstUserNestedInput
    tasks?: MstTaskUncheckedUpdateManyWithoutAssigneeUserNestedInput
    ints?: MstIntUncheckedUpdateManyWithoutUserNestedInput
  }

  export type MstUserCreateManyInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstUserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstUserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstSpaceCreateInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutSpacesInput
    tasks?: MstTaskCreateNestedManyWithoutSpaceInput
    ints?: MstIntCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceUncheckedCreateInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: MstTaskUncheckedCreateNestedManyWithoutSpaceInput
    ints?: MstIntUncheckedCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutSpacesNestedInput
    tasks?: MstTaskUpdateManyWithoutSpaceNestedInput
    ints?: MstIntUpdateManyWithoutSpaceNestedInput
  }

  export type MstSpaceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: MstTaskUncheckedUpdateManyWithoutSpaceNestedInput
    ints?: MstIntUncheckedUpdateManyWithoutSpaceNestedInput
  }

  export type MstSpaceCreateManyInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstSpaceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstSpaceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskCreateInput = {
    id: string
    taskName: string
    assignee?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assigneeUser?: MstUserCreateNestedOneWithoutTasksInput
    space?: MstSpaceCreateNestedOneWithoutTasksInput
    assignees?: MstTaskAssigneeCreateNestedManyWithoutTaskInput
  }

  export type MstTaskUncheckedCreateInput = {
    id: string
    taskName: string
    assignee?: string | null
    assigneeId?: string | null
    spaceId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignees?: MstTaskAssigneeUncheckedCreateNestedManyWithoutTaskInput
  }

  export type MstTaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assigneeUser?: MstUserUpdateOneWithoutTasksNestedInput
    space?: MstSpaceUpdateOneWithoutTasksNestedInput
    assignees?: MstTaskAssigneeUpdateManyWithoutTaskNestedInput
  }

  export type MstTaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignees?: MstTaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput
  }

  export type MstTaskCreateManyInput = {
    id: string
    taskName: string
    assignee?: string | null
    assigneeId?: string | null
    spaceId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskAssigneeCreateInput = {
    id: string
    assigneeId: string
    assigneeName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    task: MstTaskCreateNestedOneWithoutAssigneesInput
  }

  export type MstTaskAssigneeUncheckedCreateInput = {
    id: string
    taskId: string
    assigneeId: string
    assigneeName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskAssigneeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    task?: MstTaskUpdateOneRequiredWithoutAssigneesNestedInput
  }

  export type MstTaskAssigneeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskId?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskAssigneeCreateManyInput = {
    id: string
    taskId: string
    assigneeId: string
    assigneeName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskAssigneeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskAssigneeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskId?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstIntCreateInput = {
    pulledAt?: Date | string
    userName?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
    user?: MstUserCreateNestedOneWithoutIntsInput
    space?: MstSpaceCreateNestedOneWithoutIntsInput
  }

  export type MstIntUncheckedCreateInput = {
    id?: number
    pulledAt?: Date | string
    userId?: string | null
    userName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
  }

  export type MstIntUpdateInput = {
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    user?: MstUserUpdateOneWithoutIntsNestedInput
    space?: MstSpaceUpdateOneWithoutIntsNestedInput
  }

  export type MstIntUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MstIntCreateManyInput = {
    id?: number
    pulledAt?: Date | string
    userId?: string | null
    userName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
  }

  export type MstIntUpdateManyMutationInput = {
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MstIntUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PostCreateInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy: UserCreateNestedOneWithoutPostsInput
  }

  export type PostUncheckedCreateInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type PostUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneRequiredWithoutPostsNestedInput
  }

  export type PostUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type PostCreateManyInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type PostUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type AccountCreateInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
    user: UserCreateNestedOneWithoutAccountsInput
  }

  export type AccountUncheckedCreateInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
    user?: UserUpdateOneRequiredWithoutAccountsNestedInput
  }

  export type AccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountCreateManyInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SessionCreateInput = {
    id?: string
    sessionToken: string
    expires: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    mstUser?: MstUserCreateNestedOneWithoutLinkedAuthUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserId?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mstUser?: MstUserUpdateOneWithoutLinkedAuthUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserId?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserId?: string | null
    mstUserLinkSkippedAt?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserId?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type VerificationTokenCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUncheckedCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenCreateManyInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateManyMutationInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateManyInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type MstUserListRelationFilter = {
    every?: MstUserWhereInput
    some?: MstUserWhereInput
    none?: MstUserWhereInput
  }

  export type MstSpaceListRelationFilter = {
    every?: MstSpaceWhereInput
    some?: MstSpaceWhereInput
    none?: MstSpaceWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type MstUserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MstSpaceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MstTeamCountOrderByAggregateInput = {
    id?: SortOrder
    teamName?: SortOrder
    ownerName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTeamAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MstTeamMaxOrderByAggregateInput = {
    id?: SortOrder
    teamName?: SortOrder
    ownerName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTeamMinOrderByAggregateInput = {
    id?: SortOrder
    teamName?: SortOrder
    ownerName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTeamSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type MstTeamNullableScalarRelationFilter = {
    is?: MstTeamWhereInput | null
    isNot?: MstTeamWhereInput | null
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type MstTaskListRelationFilter = {
    every?: MstTaskWhereInput
    some?: MstTaskWhereInput
    none?: MstTaskWhereInput
  }

  export type MstIntListRelationFilter = {
    every?: MstIntWhereInput
    some?: MstIntWhereInput
    none?: MstIntWhereInput
  }

  export type MstTaskOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MstIntOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MstUserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    role?: SortOrder
    company?: SortOrder
    status?: SortOrder
    profilePictureUrl?: SortOrder
    mstTeamId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstUserAvgOrderByAggregateInput = {
    mstTeamId?: SortOrder
  }

  export type MstUserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    role?: SortOrder
    company?: SortOrder
    status?: SortOrder
    profilePictureUrl?: SortOrder
    mstTeamId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstUserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    role?: SortOrder
    company?: SortOrder
    status?: SortOrder
    profilePictureUrl?: SortOrder
    mstTeamId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstUserSumOrderByAggregateInput = {
    mstTeamId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type MstSpaceCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    key?: SortOrder
    owner?: SortOrder
    status?: SortOrder
    mstTeamId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstSpaceAvgOrderByAggregateInput = {
    mstTeamId?: SortOrder
  }

  export type MstSpaceMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    key?: SortOrder
    owner?: SortOrder
    status?: SortOrder
    mstTeamId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstSpaceMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    key?: SortOrder
    owner?: SortOrder
    status?: SortOrder
    mstTeamId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstSpaceSumOrderByAggregateInput = {
    mstTeamId?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type MstUserNullableScalarRelationFilter = {
    is?: MstUserWhereInput | null
    isNot?: MstUserWhereInput | null
  }

  export type MstSpaceNullableScalarRelationFilter = {
    is?: MstSpaceWhereInput | null
    isNot?: MstSpaceWhereInput | null
  }

  export type MstTaskAssigneeListRelationFilter = {
    every?: MstTaskAssigneeWhereInput
    some?: MstTaskAssigneeWhereInput
    none?: MstTaskAssigneeWhereInput
  }

  export type MstTaskAssigneeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MstTaskCountOrderByAggregateInput = {
    id?: SortOrder
    taskName?: SortOrder
    assignee?: SortOrder
    assigneeId?: SortOrder
    spaceId?: SortOrder
    startDate?: SortOrder
    dueDate?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
    url?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTaskAvgOrderByAggregateInput = {
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
  }

  export type MstTaskMaxOrderByAggregateInput = {
    id?: SortOrder
    taskName?: SortOrder
    assignee?: SortOrder
    assigneeId?: SortOrder
    spaceId?: SortOrder
    startDate?: SortOrder
    dueDate?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
    url?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTaskMinOrderByAggregateInput = {
    id?: SortOrder
    taskName?: SortOrder
    assignee?: SortOrder
    assigneeId?: SortOrder
    spaceId?: SortOrder
    startDate?: SortOrder
    dueDate?: SortOrder
    priority?: SortOrder
    status?: SortOrder
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
    url?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTaskSumOrderByAggregateInput = {
    actualPoint?: SortOrder
    estimatePoint?: SortOrder
    timeTrackedMs?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type MstTaskScalarRelationFilter = {
    is?: MstTaskWhereInput
    isNot?: MstTaskWhereInput
  }

  export type MstTaskAssigneeTaskIdAssigneeIdCompoundUniqueInput = {
    taskId: string
    assigneeId: string
  }

  export type MstTaskAssigneeCountOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    assigneeId?: SortOrder
    assigneeName?: SortOrder
    spaceId?: SortOrder
    spaceName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTaskAssigneeMaxOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    assigneeId?: SortOrder
    assigneeName?: SortOrder
    spaceId?: SortOrder
    spaceName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstTaskAssigneeMinOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    assigneeId?: SortOrder
    assigneeName?: SortOrder
    spaceId?: SortOrder
    spaceName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MstIntCountOrderByAggregateInput = {
    id?: SortOrder
    pulledAt?: SortOrder
    userId?: SortOrder
    userName?: SortOrder
    spaceId?: SortOrder
    spaceName?: SortOrder
    month?: SortOrder
    year?: SortOrder
    recordCount?: SortOrder
    note?: SortOrder
  }

  export type MstIntAvgOrderByAggregateInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    recordCount?: SortOrder
  }

  export type MstIntMaxOrderByAggregateInput = {
    id?: SortOrder
    pulledAt?: SortOrder
    userId?: SortOrder
    userName?: SortOrder
    spaceId?: SortOrder
    spaceName?: SortOrder
    month?: SortOrder
    year?: SortOrder
    recordCount?: SortOrder
    note?: SortOrder
  }

  export type MstIntMinOrderByAggregateInput = {
    id?: SortOrder
    pulledAt?: SortOrder
    userId?: SortOrder
    userName?: SortOrder
    spaceId?: SortOrder
    spaceName?: SortOrder
    month?: SortOrder
    year?: SortOrder
    recordCount?: SortOrder
    note?: SortOrder
  }

  export type MstIntSumOrderByAggregateInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    recordCount?: SortOrder
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type PostCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PostMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AccountProviderProviderAccountIdCompoundUniqueInput = {
    provider: string
    providerAccountId: string
  }

  export type AccountCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountAvgOrderByAggregateInput = {
    expires_at?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountSumOrderByAggregateInput = {
    expires_at?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type AccountListRelationFilter = {
    every?: AccountWhereInput
    some?: AccountWhereInput
    none?: AccountWhereInput
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type PostListRelationFilter = {
    every?: PostWhereInput
    some?: PostWhereInput
    none?: PostWhereInput
  }

  export type AccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    mstUserId?: SortOrder
    mstUserLinkSkippedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    mstUserId?: SortOrder
    mstUserLinkSkippedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    mstUserId?: SortOrder
    mstUserLinkSkippedAt?: SortOrder
  }

  export type VerificationTokenIdentifierTokenCompoundUniqueInput = {
    identifier: string
    token: string
  }

  export type VerificationTokenCountOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMaxOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMinOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type MstUserCreateNestedManyWithoutMstTeamInput = {
    create?: XOR<MstUserCreateWithoutMstTeamInput, MstUserUncheckedCreateWithoutMstTeamInput> | MstUserCreateWithoutMstTeamInput[] | MstUserUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstUserCreateOrConnectWithoutMstTeamInput | MstUserCreateOrConnectWithoutMstTeamInput[]
    createMany?: MstUserCreateManyMstTeamInputEnvelope
    connect?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
  }

  export type MstSpaceCreateNestedManyWithoutMstTeamInput = {
    create?: XOR<MstSpaceCreateWithoutMstTeamInput, MstSpaceUncheckedCreateWithoutMstTeamInput> | MstSpaceCreateWithoutMstTeamInput[] | MstSpaceUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstSpaceCreateOrConnectWithoutMstTeamInput | MstSpaceCreateOrConnectWithoutMstTeamInput[]
    createMany?: MstSpaceCreateManyMstTeamInputEnvelope
    connect?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
  }

  export type MstUserUncheckedCreateNestedManyWithoutMstTeamInput = {
    create?: XOR<MstUserCreateWithoutMstTeamInput, MstUserUncheckedCreateWithoutMstTeamInput> | MstUserCreateWithoutMstTeamInput[] | MstUserUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstUserCreateOrConnectWithoutMstTeamInput | MstUserCreateOrConnectWithoutMstTeamInput[]
    createMany?: MstUserCreateManyMstTeamInputEnvelope
    connect?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
  }

  export type MstSpaceUncheckedCreateNestedManyWithoutMstTeamInput = {
    create?: XOR<MstSpaceCreateWithoutMstTeamInput, MstSpaceUncheckedCreateWithoutMstTeamInput> | MstSpaceCreateWithoutMstTeamInput[] | MstSpaceUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstSpaceCreateOrConnectWithoutMstTeamInput | MstSpaceCreateOrConnectWithoutMstTeamInput[]
    createMany?: MstSpaceCreateManyMstTeamInputEnvelope
    connect?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type MstUserUpdateManyWithoutMstTeamNestedInput = {
    create?: XOR<MstUserCreateWithoutMstTeamInput, MstUserUncheckedCreateWithoutMstTeamInput> | MstUserCreateWithoutMstTeamInput[] | MstUserUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstUserCreateOrConnectWithoutMstTeamInput | MstUserCreateOrConnectWithoutMstTeamInput[]
    upsert?: MstUserUpsertWithWhereUniqueWithoutMstTeamInput | MstUserUpsertWithWhereUniqueWithoutMstTeamInput[]
    createMany?: MstUserCreateManyMstTeamInputEnvelope
    set?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    disconnect?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    delete?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    connect?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    update?: MstUserUpdateWithWhereUniqueWithoutMstTeamInput | MstUserUpdateWithWhereUniqueWithoutMstTeamInput[]
    updateMany?: MstUserUpdateManyWithWhereWithoutMstTeamInput | MstUserUpdateManyWithWhereWithoutMstTeamInput[]
    deleteMany?: MstUserScalarWhereInput | MstUserScalarWhereInput[]
  }

  export type MstSpaceUpdateManyWithoutMstTeamNestedInput = {
    create?: XOR<MstSpaceCreateWithoutMstTeamInput, MstSpaceUncheckedCreateWithoutMstTeamInput> | MstSpaceCreateWithoutMstTeamInput[] | MstSpaceUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstSpaceCreateOrConnectWithoutMstTeamInput | MstSpaceCreateOrConnectWithoutMstTeamInput[]
    upsert?: MstSpaceUpsertWithWhereUniqueWithoutMstTeamInput | MstSpaceUpsertWithWhereUniqueWithoutMstTeamInput[]
    createMany?: MstSpaceCreateManyMstTeamInputEnvelope
    set?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    disconnect?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    delete?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    connect?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    update?: MstSpaceUpdateWithWhereUniqueWithoutMstTeamInput | MstSpaceUpdateWithWhereUniqueWithoutMstTeamInput[]
    updateMany?: MstSpaceUpdateManyWithWhereWithoutMstTeamInput | MstSpaceUpdateManyWithWhereWithoutMstTeamInput[]
    deleteMany?: MstSpaceScalarWhereInput | MstSpaceScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MstUserUncheckedUpdateManyWithoutMstTeamNestedInput = {
    create?: XOR<MstUserCreateWithoutMstTeamInput, MstUserUncheckedCreateWithoutMstTeamInput> | MstUserCreateWithoutMstTeamInput[] | MstUserUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstUserCreateOrConnectWithoutMstTeamInput | MstUserCreateOrConnectWithoutMstTeamInput[]
    upsert?: MstUserUpsertWithWhereUniqueWithoutMstTeamInput | MstUserUpsertWithWhereUniqueWithoutMstTeamInput[]
    createMany?: MstUserCreateManyMstTeamInputEnvelope
    set?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    disconnect?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    delete?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    connect?: MstUserWhereUniqueInput | MstUserWhereUniqueInput[]
    update?: MstUserUpdateWithWhereUniqueWithoutMstTeamInput | MstUserUpdateWithWhereUniqueWithoutMstTeamInput[]
    updateMany?: MstUserUpdateManyWithWhereWithoutMstTeamInput | MstUserUpdateManyWithWhereWithoutMstTeamInput[]
    deleteMany?: MstUserScalarWhereInput | MstUserScalarWhereInput[]
  }

  export type MstSpaceUncheckedUpdateManyWithoutMstTeamNestedInput = {
    create?: XOR<MstSpaceCreateWithoutMstTeamInput, MstSpaceUncheckedCreateWithoutMstTeamInput> | MstSpaceCreateWithoutMstTeamInput[] | MstSpaceUncheckedCreateWithoutMstTeamInput[]
    connectOrCreate?: MstSpaceCreateOrConnectWithoutMstTeamInput | MstSpaceCreateOrConnectWithoutMstTeamInput[]
    upsert?: MstSpaceUpsertWithWhereUniqueWithoutMstTeamInput | MstSpaceUpsertWithWhereUniqueWithoutMstTeamInput[]
    createMany?: MstSpaceCreateManyMstTeamInputEnvelope
    set?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    disconnect?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    delete?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    connect?: MstSpaceWhereUniqueInput | MstSpaceWhereUniqueInput[]
    update?: MstSpaceUpdateWithWhereUniqueWithoutMstTeamInput | MstSpaceUpdateWithWhereUniqueWithoutMstTeamInput[]
    updateMany?: MstSpaceUpdateManyWithWhereWithoutMstTeamInput | MstSpaceUpdateManyWithWhereWithoutMstTeamInput[]
    deleteMany?: MstSpaceScalarWhereInput | MstSpaceScalarWhereInput[]
  }

  export type MstTeamCreateNestedOneWithoutUsersInput = {
    create?: XOR<MstTeamCreateWithoutUsersInput, MstTeamUncheckedCreateWithoutUsersInput>
    connectOrCreate?: MstTeamCreateOrConnectWithoutUsersInput
    connect?: MstTeamWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutMstUserInput = {
    create?: XOR<UserCreateWithoutMstUserInput, UserUncheckedCreateWithoutMstUserInput>
    connectOrCreate?: UserCreateOrConnectWithoutMstUserInput
    connect?: UserWhereUniqueInput
  }

  export type MstTaskCreateNestedManyWithoutAssigneeUserInput = {
    create?: XOR<MstTaskCreateWithoutAssigneeUserInput, MstTaskUncheckedCreateWithoutAssigneeUserInput> | MstTaskCreateWithoutAssigneeUserInput[] | MstTaskUncheckedCreateWithoutAssigneeUserInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutAssigneeUserInput | MstTaskCreateOrConnectWithoutAssigneeUserInput[]
    createMany?: MstTaskCreateManyAssigneeUserInputEnvelope
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
  }

  export type MstIntCreateNestedManyWithoutUserInput = {
    create?: XOR<MstIntCreateWithoutUserInput, MstIntUncheckedCreateWithoutUserInput> | MstIntCreateWithoutUserInput[] | MstIntUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutUserInput | MstIntCreateOrConnectWithoutUserInput[]
    createMany?: MstIntCreateManyUserInputEnvelope
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedOneWithoutMstUserInput = {
    create?: XOR<UserCreateWithoutMstUserInput, UserUncheckedCreateWithoutMstUserInput>
    connectOrCreate?: UserCreateOrConnectWithoutMstUserInput
    connect?: UserWhereUniqueInput
  }

  export type MstTaskUncheckedCreateNestedManyWithoutAssigneeUserInput = {
    create?: XOR<MstTaskCreateWithoutAssigneeUserInput, MstTaskUncheckedCreateWithoutAssigneeUserInput> | MstTaskCreateWithoutAssigneeUserInput[] | MstTaskUncheckedCreateWithoutAssigneeUserInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutAssigneeUserInput | MstTaskCreateOrConnectWithoutAssigneeUserInput[]
    createMany?: MstTaskCreateManyAssigneeUserInputEnvelope
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
  }

  export type MstIntUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<MstIntCreateWithoutUserInput, MstIntUncheckedCreateWithoutUserInput> | MstIntCreateWithoutUserInput[] | MstIntUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutUserInput | MstIntCreateOrConnectWithoutUserInput[]
    createMany?: MstIntCreateManyUserInputEnvelope
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
  }

  export type MstTeamUpdateOneWithoutUsersNestedInput = {
    create?: XOR<MstTeamCreateWithoutUsersInput, MstTeamUncheckedCreateWithoutUsersInput>
    connectOrCreate?: MstTeamCreateOrConnectWithoutUsersInput
    upsert?: MstTeamUpsertWithoutUsersInput
    disconnect?: MstTeamWhereInput | boolean
    delete?: MstTeamWhereInput | boolean
    connect?: MstTeamWhereUniqueInput
    update?: XOR<XOR<MstTeamUpdateToOneWithWhereWithoutUsersInput, MstTeamUpdateWithoutUsersInput>, MstTeamUncheckedUpdateWithoutUsersInput>
  }

  export type UserUpdateOneWithoutMstUserNestedInput = {
    create?: XOR<UserCreateWithoutMstUserInput, UserUncheckedCreateWithoutMstUserInput>
    connectOrCreate?: UserCreateOrConnectWithoutMstUserInput
    upsert?: UserUpsertWithoutMstUserInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutMstUserInput, UserUpdateWithoutMstUserInput>, UserUncheckedUpdateWithoutMstUserInput>
  }

  export type MstTaskUpdateManyWithoutAssigneeUserNestedInput = {
    create?: XOR<MstTaskCreateWithoutAssigneeUserInput, MstTaskUncheckedCreateWithoutAssigneeUserInput> | MstTaskCreateWithoutAssigneeUserInput[] | MstTaskUncheckedCreateWithoutAssigneeUserInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutAssigneeUserInput | MstTaskCreateOrConnectWithoutAssigneeUserInput[]
    upsert?: MstTaskUpsertWithWhereUniqueWithoutAssigneeUserInput | MstTaskUpsertWithWhereUniqueWithoutAssigneeUserInput[]
    createMany?: MstTaskCreateManyAssigneeUserInputEnvelope
    set?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    disconnect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    delete?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    update?: MstTaskUpdateWithWhereUniqueWithoutAssigneeUserInput | MstTaskUpdateWithWhereUniqueWithoutAssigneeUserInput[]
    updateMany?: MstTaskUpdateManyWithWhereWithoutAssigneeUserInput | MstTaskUpdateManyWithWhereWithoutAssigneeUserInput[]
    deleteMany?: MstTaskScalarWhereInput | MstTaskScalarWhereInput[]
  }

  export type MstIntUpdateManyWithoutUserNestedInput = {
    create?: XOR<MstIntCreateWithoutUserInput, MstIntUncheckedCreateWithoutUserInput> | MstIntCreateWithoutUserInput[] | MstIntUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutUserInput | MstIntCreateOrConnectWithoutUserInput[]
    upsert?: MstIntUpsertWithWhereUniqueWithoutUserInput | MstIntUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: MstIntCreateManyUserInputEnvelope
    set?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    disconnect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    delete?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    update?: MstIntUpdateWithWhereUniqueWithoutUserInput | MstIntUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: MstIntUpdateManyWithWhereWithoutUserInput | MstIntUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: MstIntScalarWhereInput | MstIntScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUncheckedUpdateOneWithoutMstUserNestedInput = {
    create?: XOR<UserCreateWithoutMstUserInput, UserUncheckedCreateWithoutMstUserInput>
    connectOrCreate?: UserCreateOrConnectWithoutMstUserInput
    upsert?: UserUpsertWithoutMstUserInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutMstUserInput, UserUpdateWithoutMstUserInput>, UserUncheckedUpdateWithoutMstUserInput>
  }

  export type MstTaskUncheckedUpdateManyWithoutAssigneeUserNestedInput = {
    create?: XOR<MstTaskCreateWithoutAssigneeUserInput, MstTaskUncheckedCreateWithoutAssigneeUserInput> | MstTaskCreateWithoutAssigneeUserInput[] | MstTaskUncheckedCreateWithoutAssigneeUserInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutAssigneeUserInput | MstTaskCreateOrConnectWithoutAssigneeUserInput[]
    upsert?: MstTaskUpsertWithWhereUniqueWithoutAssigneeUserInput | MstTaskUpsertWithWhereUniqueWithoutAssigneeUserInput[]
    createMany?: MstTaskCreateManyAssigneeUserInputEnvelope
    set?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    disconnect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    delete?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    update?: MstTaskUpdateWithWhereUniqueWithoutAssigneeUserInput | MstTaskUpdateWithWhereUniqueWithoutAssigneeUserInput[]
    updateMany?: MstTaskUpdateManyWithWhereWithoutAssigneeUserInput | MstTaskUpdateManyWithWhereWithoutAssigneeUserInput[]
    deleteMany?: MstTaskScalarWhereInput | MstTaskScalarWhereInput[]
  }

  export type MstIntUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<MstIntCreateWithoutUserInput, MstIntUncheckedCreateWithoutUserInput> | MstIntCreateWithoutUserInput[] | MstIntUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutUserInput | MstIntCreateOrConnectWithoutUserInput[]
    upsert?: MstIntUpsertWithWhereUniqueWithoutUserInput | MstIntUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: MstIntCreateManyUserInputEnvelope
    set?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    disconnect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    delete?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    update?: MstIntUpdateWithWhereUniqueWithoutUserInput | MstIntUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: MstIntUpdateManyWithWhereWithoutUserInput | MstIntUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: MstIntScalarWhereInput | MstIntScalarWhereInput[]
  }

  export type MstTeamCreateNestedOneWithoutSpacesInput = {
    create?: XOR<MstTeamCreateWithoutSpacesInput, MstTeamUncheckedCreateWithoutSpacesInput>
    connectOrCreate?: MstTeamCreateOrConnectWithoutSpacesInput
    connect?: MstTeamWhereUniqueInput
  }

  export type MstTaskCreateNestedManyWithoutSpaceInput = {
    create?: XOR<MstTaskCreateWithoutSpaceInput, MstTaskUncheckedCreateWithoutSpaceInput> | MstTaskCreateWithoutSpaceInput[] | MstTaskUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutSpaceInput | MstTaskCreateOrConnectWithoutSpaceInput[]
    createMany?: MstTaskCreateManySpaceInputEnvelope
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
  }

  export type MstIntCreateNestedManyWithoutSpaceInput = {
    create?: XOR<MstIntCreateWithoutSpaceInput, MstIntUncheckedCreateWithoutSpaceInput> | MstIntCreateWithoutSpaceInput[] | MstIntUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutSpaceInput | MstIntCreateOrConnectWithoutSpaceInput[]
    createMany?: MstIntCreateManySpaceInputEnvelope
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
  }

  export type MstTaskUncheckedCreateNestedManyWithoutSpaceInput = {
    create?: XOR<MstTaskCreateWithoutSpaceInput, MstTaskUncheckedCreateWithoutSpaceInput> | MstTaskCreateWithoutSpaceInput[] | MstTaskUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutSpaceInput | MstTaskCreateOrConnectWithoutSpaceInput[]
    createMany?: MstTaskCreateManySpaceInputEnvelope
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
  }

  export type MstIntUncheckedCreateNestedManyWithoutSpaceInput = {
    create?: XOR<MstIntCreateWithoutSpaceInput, MstIntUncheckedCreateWithoutSpaceInput> | MstIntCreateWithoutSpaceInput[] | MstIntUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutSpaceInput | MstIntCreateOrConnectWithoutSpaceInput[]
    createMany?: MstIntCreateManySpaceInputEnvelope
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
  }

  export type MstTeamUpdateOneWithoutSpacesNestedInput = {
    create?: XOR<MstTeamCreateWithoutSpacesInput, MstTeamUncheckedCreateWithoutSpacesInput>
    connectOrCreate?: MstTeamCreateOrConnectWithoutSpacesInput
    upsert?: MstTeamUpsertWithoutSpacesInput
    disconnect?: MstTeamWhereInput | boolean
    delete?: MstTeamWhereInput | boolean
    connect?: MstTeamWhereUniqueInput
    update?: XOR<XOR<MstTeamUpdateToOneWithWhereWithoutSpacesInput, MstTeamUpdateWithoutSpacesInput>, MstTeamUncheckedUpdateWithoutSpacesInput>
  }

  export type MstTaskUpdateManyWithoutSpaceNestedInput = {
    create?: XOR<MstTaskCreateWithoutSpaceInput, MstTaskUncheckedCreateWithoutSpaceInput> | MstTaskCreateWithoutSpaceInput[] | MstTaskUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutSpaceInput | MstTaskCreateOrConnectWithoutSpaceInput[]
    upsert?: MstTaskUpsertWithWhereUniqueWithoutSpaceInput | MstTaskUpsertWithWhereUniqueWithoutSpaceInput[]
    createMany?: MstTaskCreateManySpaceInputEnvelope
    set?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    disconnect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    delete?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    update?: MstTaskUpdateWithWhereUniqueWithoutSpaceInput | MstTaskUpdateWithWhereUniqueWithoutSpaceInput[]
    updateMany?: MstTaskUpdateManyWithWhereWithoutSpaceInput | MstTaskUpdateManyWithWhereWithoutSpaceInput[]
    deleteMany?: MstTaskScalarWhereInput | MstTaskScalarWhereInput[]
  }

  export type MstIntUpdateManyWithoutSpaceNestedInput = {
    create?: XOR<MstIntCreateWithoutSpaceInput, MstIntUncheckedCreateWithoutSpaceInput> | MstIntCreateWithoutSpaceInput[] | MstIntUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutSpaceInput | MstIntCreateOrConnectWithoutSpaceInput[]
    upsert?: MstIntUpsertWithWhereUniqueWithoutSpaceInput | MstIntUpsertWithWhereUniqueWithoutSpaceInput[]
    createMany?: MstIntCreateManySpaceInputEnvelope
    set?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    disconnect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    delete?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    update?: MstIntUpdateWithWhereUniqueWithoutSpaceInput | MstIntUpdateWithWhereUniqueWithoutSpaceInput[]
    updateMany?: MstIntUpdateManyWithWhereWithoutSpaceInput | MstIntUpdateManyWithWhereWithoutSpaceInput[]
    deleteMany?: MstIntScalarWhereInput | MstIntScalarWhereInput[]
  }

  export type MstTaskUncheckedUpdateManyWithoutSpaceNestedInput = {
    create?: XOR<MstTaskCreateWithoutSpaceInput, MstTaskUncheckedCreateWithoutSpaceInput> | MstTaskCreateWithoutSpaceInput[] | MstTaskUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstTaskCreateOrConnectWithoutSpaceInput | MstTaskCreateOrConnectWithoutSpaceInput[]
    upsert?: MstTaskUpsertWithWhereUniqueWithoutSpaceInput | MstTaskUpsertWithWhereUniqueWithoutSpaceInput[]
    createMany?: MstTaskCreateManySpaceInputEnvelope
    set?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    disconnect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    delete?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    connect?: MstTaskWhereUniqueInput | MstTaskWhereUniqueInput[]
    update?: MstTaskUpdateWithWhereUniqueWithoutSpaceInput | MstTaskUpdateWithWhereUniqueWithoutSpaceInput[]
    updateMany?: MstTaskUpdateManyWithWhereWithoutSpaceInput | MstTaskUpdateManyWithWhereWithoutSpaceInput[]
    deleteMany?: MstTaskScalarWhereInput | MstTaskScalarWhereInput[]
  }

  export type MstIntUncheckedUpdateManyWithoutSpaceNestedInput = {
    create?: XOR<MstIntCreateWithoutSpaceInput, MstIntUncheckedCreateWithoutSpaceInput> | MstIntCreateWithoutSpaceInput[] | MstIntUncheckedCreateWithoutSpaceInput[]
    connectOrCreate?: MstIntCreateOrConnectWithoutSpaceInput | MstIntCreateOrConnectWithoutSpaceInput[]
    upsert?: MstIntUpsertWithWhereUniqueWithoutSpaceInput | MstIntUpsertWithWhereUniqueWithoutSpaceInput[]
    createMany?: MstIntCreateManySpaceInputEnvelope
    set?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    disconnect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    delete?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    connect?: MstIntWhereUniqueInput | MstIntWhereUniqueInput[]
    update?: MstIntUpdateWithWhereUniqueWithoutSpaceInput | MstIntUpdateWithWhereUniqueWithoutSpaceInput[]
    updateMany?: MstIntUpdateManyWithWhereWithoutSpaceInput | MstIntUpdateManyWithWhereWithoutSpaceInput[]
    deleteMany?: MstIntScalarWhereInput | MstIntScalarWhereInput[]
  }

  export type MstUserCreateNestedOneWithoutTasksInput = {
    create?: XOR<MstUserCreateWithoutTasksInput, MstUserUncheckedCreateWithoutTasksInput>
    connectOrCreate?: MstUserCreateOrConnectWithoutTasksInput
    connect?: MstUserWhereUniqueInput
  }

  export type MstSpaceCreateNestedOneWithoutTasksInput = {
    create?: XOR<MstSpaceCreateWithoutTasksInput, MstSpaceUncheckedCreateWithoutTasksInput>
    connectOrCreate?: MstSpaceCreateOrConnectWithoutTasksInput
    connect?: MstSpaceWhereUniqueInput
  }

  export type MstTaskAssigneeCreateNestedManyWithoutTaskInput = {
    create?: XOR<MstTaskAssigneeCreateWithoutTaskInput, MstTaskAssigneeUncheckedCreateWithoutTaskInput> | MstTaskAssigneeCreateWithoutTaskInput[] | MstTaskAssigneeUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: MstTaskAssigneeCreateOrConnectWithoutTaskInput | MstTaskAssigneeCreateOrConnectWithoutTaskInput[]
    createMany?: MstTaskAssigneeCreateManyTaskInputEnvelope
    connect?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
  }

  export type MstTaskAssigneeUncheckedCreateNestedManyWithoutTaskInput = {
    create?: XOR<MstTaskAssigneeCreateWithoutTaskInput, MstTaskAssigneeUncheckedCreateWithoutTaskInput> | MstTaskAssigneeCreateWithoutTaskInput[] | MstTaskAssigneeUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: MstTaskAssigneeCreateOrConnectWithoutTaskInput | MstTaskAssigneeCreateOrConnectWithoutTaskInput[]
    createMany?: MstTaskAssigneeCreateManyTaskInputEnvelope
    connect?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MstUserUpdateOneWithoutTasksNestedInput = {
    create?: XOR<MstUserCreateWithoutTasksInput, MstUserUncheckedCreateWithoutTasksInput>
    connectOrCreate?: MstUserCreateOrConnectWithoutTasksInput
    upsert?: MstUserUpsertWithoutTasksInput
    disconnect?: MstUserWhereInput | boolean
    delete?: MstUserWhereInput | boolean
    connect?: MstUserWhereUniqueInput
    update?: XOR<XOR<MstUserUpdateToOneWithWhereWithoutTasksInput, MstUserUpdateWithoutTasksInput>, MstUserUncheckedUpdateWithoutTasksInput>
  }

  export type MstSpaceUpdateOneWithoutTasksNestedInput = {
    create?: XOR<MstSpaceCreateWithoutTasksInput, MstSpaceUncheckedCreateWithoutTasksInput>
    connectOrCreate?: MstSpaceCreateOrConnectWithoutTasksInput
    upsert?: MstSpaceUpsertWithoutTasksInput
    disconnect?: MstSpaceWhereInput | boolean
    delete?: MstSpaceWhereInput | boolean
    connect?: MstSpaceWhereUniqueInput
    update?: XOR<XOR<MstSpaceUpdateToOneWithWhereWithoutTasksInput, MstSpaceUpdateWithoutTasksInput>, MstSpaceUncheckedUpdateWithoutTasksInput>
  }

  export type MstTaskAssigneeUpdateManyWithoutTaskNestedInput = {
    create?: XOR<MstTaskAssigneeCreateWithoutTaskInput, MstTaskAssigneeUncheckedCreateWithoutTaskInput> | MstTaskAssigneeCreateWithoutTaskInput[] | MstTaskAssigneeUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: MstTaskAssigneeCreateOrConnectWithoutTaskInput | MstTaskAssigneeCreateOrConnectWithoutTaskInput[]
    upsert?: MstTaskAssigneeUpsertWithWhereUniqueWithoutTaskInput | MstTaskAssigneeUpsertWithWhereUniqueWithoutTaskInput[]
    createMany?: MstTaskAssigneeCreateManyTaskInputEnvelope
    set?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    disconnect?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    delete?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    connect?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    update?: MstTaskAssigneeUpdateWithWhereUniqueWithoutTaskInput | MstTaskAssigneeUpdateWithWhereUniqueWithoutTaskInput[]
    updateMany?: MstTaskAssigneeUpdateManyWithWhereWithoutTaskInput | MstTaskAssigneeUpdateManyWithWhereWithoutTaskInput[]
    deleteMany?: MstTaskAssigneeScalarWhereInput | MstTaskAssigneeScalarWhereInput[]
  }

  export type MstTaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput = {
    create?: XOR<MstTaskAssigneeCreateWithoutTaskInput, MstTaskAssigneeUncheckedCreateWithoutTaskInput> | MstTaskAssigneeCreateWithoutTaskInput[] | MstTaskAssigneeUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: MstTaskAssigneeCreateOrConnectWithoutTaskInput | MstTaskAssigneeCreateOrConnectWithoutTaskInput[]
    upsert?: MstTaskAssigneeUpsertWithWhereUniqueWithoutTaskInput | MstTaskAssigneeUpsertWithWhereUniqueWithoutTaskInput[]
    createMany?: MstTaskAssigneeCreateManyTaskInputEnvelope
    set?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    disconnect?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    delete?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    connect?: MstTaskAssigneeWhereUniqueInput | MstTaskAssigneeWhereUniqueInput[]
    update?: MstTaskAssigneeUpdateWithWhereUniqueWithoutTaskInput | MstTaskAssigneeUpdateWithWhereUniqueWithoutTaskInput[]
    updateMany?: MstTaskAssigneeUpdateManyWithWhereWithoutTaskInput | MstTaskAssigneeUpdateManyWithWhereWithoutTaskInput[]
    deleteMany?: MstTaskAssigneeScalarWhereInput | MstTaskAssigneeScalarWhereInput[]
  }

  export type MstTaskCreateNestedOneWithoutAssigneesInput = {
    create?: XOR<MstTaskCreateWithoutAssigneesInput, MstTaskUncheckedCreateWithoutAssigneesInput>
    connectOrCreate?: MstTaskCreateOrConnectWithoutAssigneesInput
    connect?: MstTaskWhereUniqueInput
  }

  export type MstTaskUpdateOneRequiredWithoutAssigneesNestedInput = {
    create?: XOR<MstTaskCreateWithoutAssigneesInput, MstTaskUncheckedCreateWithoutAssigneesInput>
    connectOrCreate?: MstTaskCreateOrConnectWithoutAssigneesInput
    upsert?: MstTaskUpsertWithoutAssigneesInput
    connect?: MstTaskWhereUniqueInput
    update?: XOR<XOR<MstTaskUpdateToOneWithWhereWithoutAssigneesInput, MstTaskUpdateWithoutAssigneesInput>, MstTaskUncheckedUpdateWithoutAssigneesInput>
  }

  export type MstUserCreateNestedOneWithoutIntsInput = {
    create?: XOR<MstUserCreateWithoutIntsInput, MstUserUncheckedCreateWithoutIntsInput>
    connectOrCreate?: MstUserCreateOrConnectWithoutIntsInput
    connect?: MstUserWhereUniqueInput
  }

  export type MstSpaceCreateNestedOneWithoutIntsInput = {
    create?: XOR<MstSpaceCreateWithoutIntsInput, MstSpaceUncheckedCreateWithoutIntsInput>
    connectOrCreate?: MstSpaceCreateOrConnectWithoutIntsInput
    connect?: MstSpaceWhereUniqueInput
  }

  export type MstUserUpdateOneWithoutIntsNestedInput = {
    create?: XOR<MstUserCreateWithoutIntsInput, MstUserUncheckedCreateWithoutIntsInput>
    connectOrCreate?: MstUserCreateOrConnectWithoutIntsInput
    upsert?: MstUserUpsertWithoutIntsInput
    disconnect?: MstUserWhereInput | boolean
    delete?: MstUserWhereInput | boolean
    connect?: MstUserWhereUniqueInput
    update?: XOR<XOR<MstUserUpdateToOneWithWhereWithoutIntsInput, MstUserUpdateWithoutIntsInput>, MstUserUncheckedUpdateWithoutIntsInput>
  }

  export type MstSpaceUpdateOneWithoutIntsNestedInput = {
    create?: XOR<MstSpaceCreateWithoutIntsInput, MstSpaceUncheckedCreateWithoutIntsInput>
    connectOrCreate?: MstSpaceCreateOrConnectWithoutIntsInput
    upsert?: MstSpaceUpsertWithoutIntsInput
    disconnect?: MstSpaceWhereInput | boolean
    delete?: MstSpaceWhereInput | boolean
    connect?: MstSpaceWhereUniqueInput
    update?: XOR<XOR<MstSpaceUpdateToOneWithWhereWithoutIntsInput, MstSpaceUpdateWithoutIntsInput>, MstSpaceUncheckedUpdateWithoutIntsInput>
  }

  export type UserCreateNestedOneWithoutPostsInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    upsert?: UserUpsertWithoutPostsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPostsInput, UserUpdateWithoutPostsInput>, UserUncheckedUpdateWithoutPostsInput>
  }

  export type UserCreateNestedOneWithoutAccountsInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutAccountsNestedInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    upsert?: UserUpsertWithoutAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAccountsInput, UserUpdateWithoutAccountsInput>, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type MstUserCreateNestedOneWithoutLinkedAuthUserInput = {
    create?: XOR<MstUserCreateWithoutLinkedAuthUserInput, MstUserUncheckedCreateWithoutLinkedAuthUserInput>
    connectOrCreate?: MstUserCreateOrConnectWithoutLinkedAuthUserInput
    connect?: MstUserWhereUniqueInput
  }

  export type AccountCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type PostCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type AccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type PostUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type MstUserUpdateOneWithoutLinkedAuthUserNestedInput = {
    create?: XOR<MstUserCreateWithoutLinkedAuthUserInput, MstUserUncheckedCreateWithoutLinkedAuthUserInput>
    connectOrCreate?: MstUserCreateOrConnectWithoutLinkedAuthUserInput
    upsert?: MstUserUpsertWithoutLinkedAuthUserInput
    disconnect?: MstUserWhereInput | boolean
    delete?: MstUserWhereInput | boolean
    connect?: MstUserWhereUniqueInput
    update?: XOR<XOR<MstUserUpdateToOneWithWhereWithoutLinkedAuthUserInput, MstUserUpdateWithoutLinkedAuthUserInput>, MstUserUncheckedUpdateWithoutLinkedAuthUserInput>
  }

  export type AccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type PostUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCreatedByInput | PostUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCreatedByInput | PostUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCreatedByInput | PostUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type AccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type PostUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCreatedByInput | PostUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCreatedByInput | PostUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCreatedByInput | PostUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type MstUserCreateWithoutMstTeamInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAuthUser?: UserCreateNestedOneWithoutMstUserInput
    tasks?: MstTaskCreateNestedManyWithoutAssigneeUserInput
    ints?: MstIntCreateNestedManyWithoutUserInput
  }

  export type MstUserUncheckedCreateWithoutMstTeamInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAuthUser?: UserUncheckedCreateNestedOneWithoutMstUserInput
    tasks?: MstTaskUncheckedCreateNestedManyWithoutAssigneeUserInput
    ints?: MstIntUncheckedCreateNestedManyWithoutUserInput
  }

  export type MstUserCreateOrConnectWithoutMstTeamInput = {
    where: MstUserWhereUniqueInput
    create: XOR<MstUserCreateWithoutMstTeamInput, MstUserUncheckedCreateWithoutMstTeamInput>
  }

  export type MstUserCreateManyMstTeamInputEnvelope = {
    data: MstUserCreateManyMstTeamInput | MstUserCreateManyMstTeamInput[]
    skipDuplicates?: boolean
  }

  export type MstSpaceCreateWithoutMstTeamInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: MstTaskCreateNestedManyWithoutSpaceInput
    ints?: MstIntCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceUncheckedCreateWithoutMstTeamInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: MstTaskUncheckedCreateNestedManyWithoutSpaceInput
    ints?: MstIntUncheckedCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceCreateOrConnectWithoutMstTeamInput = {
    where: MstSpaceWhereUniqueInput
    create: XOR<MstSpaceCreateWithoutMstTeamInput, MstSpaceUncheckedCreateWithoutMstTeamInput>
  }

  export type MstSpaceCreateManyMstTeamInputEnvelope = {
    data: MstSpaceCreateManyMstTeamInput | MstSpaceCreateManyMstTeamInput[]
    skipDuplicates?: boolean
  }

  export type MstUserUpsertWithWhereUniqueWithoutMstTeamInput = {
    where: MstUserWhereUniqueInput
    update: XOR<MstUserUpdateWithoutMstTeamInput, MstUserUncheckedUpdateWithoutMstTeamInput>
    create: XOR<MstUserCreateWithoutMstTeamInput, MstUserUncheckedCreateWithoutMstTeamInput>
  }

  export type MstUserUpdateWithWhereUniqueWithoutMstTeamInput = {
    where: MstUserWhereUniqueInput
    data: XOR<MstUserUpdateWithoutMstTeamInput, MstUserUncheckedUpdateWithoutMstTeamInput>
  }

  export type MstUserUpdateManyWithWhereWithoutMstTeamInput = {
    where: MstUserScalarWhereInput
    data: XOR<MstUserUpdateManyMutationInput, MstUserUncheckedUpdateManyWithoutMstTeamInput>
  }

  export type MstUserScalarWhereInput = {
    AND?: MstUserScalarWhereInput | MstUserScalarWhereInput[]
    OR?: MstUserScalarWhereInput[]
    NOT?: MstUserScalarWhereInput | MstUserScalarWhereInput[]
    id?: StringFilter<"MstUser"> | string
    name?: StringFilter<"MstUser"> | string
    role?: StringNullableFilter<"MstUser"> | string | null
    company?: StringNullableFilter<"MstUser"> | string | null
    status?: StringFilter<"MstUser"> | string
    profilePictureUrl?: StringNullableFilter<"MstUser"> | string | null
    mstTeamId?: IntNullableFilter<"MstUser"> | number | null
    createdAt?: DateTimeFilter<"MstUser"> | Date | string
    updatedAt?: DateTimeFilter<"MstUser"> | Date | string
  }

  export type MstSpaceUpsertWithWhereUniqueWithoutMstTeamInput = {
    where: MstSpaceWhereUniqueInput
    update: XOR<MstSpaceUpdateWithoutMstTeamInput, MstSpaceUncheckedUpdateWithoutMstTeamInput>
    create: XOR<MstSpaceCreateWithoutMstTeamInput, MstSpaceUncheckedCreateWithoutMstTeamInput>
  }

  export type MstSpaceUpdateWithWhereUniqueWithoutMstTeamInput = {
    where: MstSpaceWhereUniqueInput
    data: XOR<MstSpaceUpdateWithoutMstTeamInput, MstSpaceUncheckedUpdateWithoutMstTeamInput>
  }

  export type MstSpaceUpdateManyWithWhereWithoutMstTeamInput = {
    where: MstSpaceScalarWhereInput
    data: XOR<MstSpaceUpdateManyMutationInput, MstSpaceUncheckedUpdateManyWithoutMstTeamInput>
  }

  export type MstSpaceScalarWhereInput = {
    AND?: MstSpaceScalarWhereInput | MstSpaceScalarWhereInput[]
    OR?: MstSpaceScalarWhereInput[]
    NOT?: MstSpaceScalarWhereInput | MstSpaceScalarWhereInput[]
    id?: StringFilter<"MstSpace"> | string
    name?: StringFilter<"MstSpace"> | string
    key?: StringNullableFilter<"MstSpace"> | string | null
    owner?: StringNullableFilter<"MstSpace"> | string | null
    status?: StringFilter<"MstSpace"> | string
    mstTeamId?: IntNullableFilter<"MstSpace"> | number | null
    createdAt?: DateTimeFilter<"MstSpace"> | Date | string
    updatedAt?: DateTimeFilter<"MstSpace"> | Date | string
  }

  export type MstTeamCreateWithoutUsersInput = {
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    spaces?: MstSpaceCreateNestedManyWithoutMstTeamInput
  }

  export type MstTeamUncheckedCreateWithoutUsersInput = {
    id?: number
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    spaces?: MstSpaceUncheckedCreateNestedManyWithoutMstTeamInput
  }

  export type MstTeamCreateOrConnectWithoutUsersInput = {
    where: MstTeamWhereUniqueInput
    create: XOR<MstTeamCreateWithoutUsersInput, MstTeamUncheckedCreateWithoutUsersInput>
  }

  export type UserCreateWithoutMstUserInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutMstUserInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutMstUserInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutMstUserInput, UserUncheckedCreateWithoutMstUserInput>
  }

  export type MstTaskCreateWithoutAssigneeUserInput = {
    id: string
    taskName: string
    assignee?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    space?: MstSpaceCreateNestedOneWithoutTasksInput
    assignees?: MstTaskAssigneeCreateNestedManyWithoutTaskInput
  }

  export type MstTaskUncheckedCreateWithoutAssigneeUserInput = {
    id: string
    taskName: string
    assignee?: string | null
    spaceId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignees?: MstTaskAssigneeUncheckedCreateNestedManyWithoutTaskInput
  }

  export type MstTaskCreateOrConnectWithoutAssigneeUserInput = {
    where: MstTaskWhereUniqueInput
    create: XOR<MstTaskCreateWithoutAssigneeUserInput, MstTaskUncheckedCreateWithoutAssigneeUserInput>
  }

  export type MstTaskCreateManyAssigneeUserInputEnvelope = {
    data: MstTaskCreateManyAssigneeUserInput | MstTaskCreateManyAssigneeUserInput[]
    skipDuplicates?: boolean
  }

  export type MstIntCreateWithoutUserInput = {
    pulledAt?: Date | string
    userName?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
    space?: MstSpaceCreateNestedOneWithoutIntsInput
  }

  export type MstIntUncheckedCreateWithoutUserInput = {
    id?: number
    pulledAt?: Date | string
    userName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
  }

  export type MstIntCreateOrConnectWithoutUserInput = {
    where: MstIntWhereUniqueInput
    create: XOR<MstIntCreateWithoutUserInput, MstIntUncheckedCreateWithoutUserInput>
  }

  export type MstIntCreateManyUserInputEnvelope = {
    data: MstIntCreateManyUserInput | MstIntCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type MstTeamUpsertWithoutUsersInput = {
    update: XOR<MstTeamUpdateWithoutUsersInput, MstTeamUncheckedUpdateWithoutUsersInput>
    create: XOR<MstTeamCreateWithoutUsersInput, MstTeamUncheckedCreateWithoutUsersInput>
    where?: MstTeamWhereInput
  }

  export type MstTeamUpdateToOneWithWhereWithoutUsersInput = {
    where?: MstTeamWhereInput
    data: XOR<MstTeamUpdateWithoutUsersInput, MstTeamUncheckedUpdateWithoutUsersInput>
  }

  export type MstTeamUpdateWithoutUsersInput = {
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    spaces?: MstSpaceUpdateManyWithoutMstTeamNestedInput
  }

  export type MstTeamUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    spaces?: MstSpaceUncheckedUpdateManyWithoutMstTeamNestedInput
  }

  export type UserUpsertWithoutMstUserInput = {
    update: XOR<UserUpdateWithoutMstUserInput, UserUncheckedUpdateWithoutMstUserInput>
    create: XOR<UserCreateWithoutMstUserInput, UserUncheckedCreateWithoutMstUserInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutMstUserInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutMstUserInput, UserUncheckedUpdateWithoutMstUserInput>
  }

  export type UserUpdateWithoutMstUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutMstUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type MstTaskUpsertWithWhereUniqueWithoutAssigneeUserInput = {
    where: MstTaskWhereUniqueInput
    update: XOR<MstTaskUpdateWithoutAssigneeUserInput, MstTaskUncheckedUpdateWithoutAssigneeUserInput>
    create: XOR<MstTaskCreateWithoutAssigneeUserInput, MstTaskUncheckedCreateWithoutAssigneeUserInput>
  }

  export type MstTaskUpdateWithWhereUniqueWithoutAssigneeUserInput = {
    where: MstTaskWhereUniqueInput
    data: XOR<MstTaskUpdateWithoutAssigneeUserInput, MstTaskUncheckedUpdateWithoutAssigneeUserInput>
  }

  export type MstTaskUpdateManyWithWhereWithoutAssigneeUserInput = {
    where: MstTaskScalarWhereInput
    data: XOR<MstTaskUpdateManyMutationInput, MstTaskUncheckedUpdateManyWithoutAssigneeUserInput>
  }

  export type MstTaskScalarWhereInput = {
    AND?: MstTaskScalarWhereInput | MstTaskScalarWhereInput[]
    OR?: MstTaskScalarWhereInput[]
    NOT?: MstTaskScalarWhereInput | MstTaskScalarWhereInput[]
    id?: StringFilter<"MstTask"> | string
    taskName?: StringFilter<"MstTask"> | string
    assignee?: StringNullableFilter<"MstTask"> | string | null
    assigneeId?: StringNullableFilter<"MstTask"> | string | null
    spaceId?: StringNullableFilter<"MstTask"> | string | null
    startDate?: DateTimeNullableFilter<"MstTask"> | Date | string | null
    dueDate?: DateTimeNullableFilter<"MstTask"> | Date | string | null
    priority?: StringNullableFilter<"MstTask"> | string | null
    status?: StringNullableFilter<"MstTask"> | string | null
    actualPoint?: FloatFilter<"MstTask"> | number
    estimatePoint?: FloatFilter<"MstTask"> | number
    timeTrackedMs?: IntFilter<"MstTask"> | number
    url?: StringNullableFilter<"MstTask"> | string | null
    createdAt?: DateTimeFilter<"MstTask"> | Date | string
    updatedAt?: DateTimeFilter<"MstTask"> | Date | string
  }

  export type MstIntUpsertWithWhereUniqueWithoutUserInput = {
    where: MstIntWhereUniqueInput
    update: XOR<MstIntUpdateWithoutUserInput, MstIntUncheckedUpdateWithoutUserInput>
    create: XOR<MstIntCreateWithoutUserInput, MstIntUncheckedCreateWithoutUserInput>
  }

  export type MstIntUpdateWithWhereUniqueWithoutUserInput = {
    where: MstIntWhereUniqueInput
    data: XOR<MstIntUpdateWithoutUserInput, MstIntUncheckedUpdateWithoutUserInput>
  }

  export type MstIntUpdateManyWithWhereWithoutUserInput = {
    where: MstIntScalarWhereInput
    data: XOR<MstIntUpdateManyMutationInput, MstIntUncheckedUpdateManyWithoutUserInput>
  }

  export type MstIntScalarWhereInput = {
    AND?: MstIntScalarWhereInput | MstIntScalarWhereInput[]
    OR?: MstIntScalarWhereInput[]
    NOT?: MstIntScalarWhereInput | MstIntScalarWhereInput[]
    id?: IntFilter<"MstInt"> | number
    pulledAt?: DateTimeFilter<"MstInt"> | Date | string
    userId?: StringNullableFilter<"MstInt"> | string | null
    userName?: StringNullableFilter<"MstInt"> | string | null
    spaceId?: StringNullableFilter<"MstInt"> | string | null
    spaceName?: StringNullableFilter<"MstInt"> | string | null
    month?: IntNullableFilter<"MstInt"> | number | null
    year?: IntNullableFilter<"MstInt"> | number | null
    recordCount?: IntNullableFilter<"MstInt"> | number | null
    note?: StringNullableFilter<"MstInt"> | string | null
  }

  export type MstTeamCreateWithoutSpacesInput = {
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: MstUserCreateNestedManyWithoutMstTeamInput
  }

  export type MstTeamUncheckedCreateWithoutSpacesInput = {
    id?: number
    teamName: string
    ownerName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: MstUserUncheckedCreateNestedManyWithoutMstTeamInput
  }

  export type MstTeamCreateOrConnectWithoutSpacesInput = {
    where: MstTeamWhereUniqueInput
    create: XOR<MstTeamCreateWithoutSpacesInput, MstTeamUncheckedCreateWithoutSpacesInput>
  }

  export type MstTaskCreateWithoutSpaceInput = {
    id: string
    taskName: string
    assignee?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assigneeUser?: MstUserCreateNestedOneWithoutTasksInput
    assignees?: MstTaskAssigneeCreateNestedManyWithoutTaskInput
  }

  export type MstTaskUncheckedCreateWithoutSpaceInput = {
    id: string
    taskName: string
    assignee?: string | null
    assigneeId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignees?: MstTaskAssigneeUncheckedCreateNestedManyWithoutTaskInput
  }

  export type MstTaskCreateOrConnectWithoutSpaceInput = {
    where: MstTaskWhereUniqueInput
    create: XOR<MstTaskCreateWithoutSpaceInput, MstTaskUncheckedCreateWithoutSpaceInput>
  }

  export type MstTaskCreateManySpaceInputEnvelope = {
    data: MstTaskCreateManySpaceInput | MstTaskCreateManySpaceInput[]
    skipDuplicates?: boolean
  }

  export type MstIntCreateWithoutSpaceInput = {
    pulledAt?: Date | string
    userName?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
    user?: MstUserCreateNestedOneWithoutIntsInput
  }

  export type MstIntUncheckedCreateWithoutSpaceInput = {
    id?: number
    pulledAt?: Date | string
    userId?: string | null
    userName?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
  }

  export type MstIntCreateOrConnectWithoutSpaceInput = {
    where: MstIntWhereUniqueInput
    create: XOR<MstIntCreateWithoutSpaceInput, MstIntUncheckedCreateWithoutSpaceInput>
  }

  export type MstIntCreateManySpaceInputEnvelope = {
    data: MstIntCreateManySpaceInput | MstIntCreateManySpaceInput[]
    skipDuplicates?: boolean
  }

  export type MstTeamUpsertWithoutSpacesInput = {
    update: XOR<MstTeamUpdateWithoutSpacesInput, MstTeamUncheckedUpdateWithoutSpacesInput>
    create: XOR<MstTeamCreateWithoutSpacesInput, MstTeamUncheckedCreateWithoutSpacesInput>
    where?: MstTeamWhereInput
  }

  export type MstTeamUpdateToOneWithWhereWithoutSpacesInput = {
    where?: MstTeamWhereInput
    data: XOR<MstTeamUpdateWithoutSpacesInput, MstTeamUncheckedUpdateWithoutSpacesInput>
  }

  export type MstTeamUpdateWithoutSpacesInput = {
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: MstUserUpdateManyWithoutMstTeamNestedInput
  }

  export type MstTeamUncheckedUpdateWithoutSpacesInput = {
    id?: IntFieldUpdateOperationsInput | number
    teamName?: StringFieldUpdateOperationsInput | string
    ownerName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: MstUserUncheckedUpdateManyWithoutMstTeamNestedInput
  }

  export type MstTaskUpsertWithWhereUniqueWithoutSpaceInput = {
    where: MstTaskWhereUniqueInput
    update: XOR<MstTaskUpdateWithoutSpaceInput, MstTaskUncheckedUpdateWithoutSpaceInput>
    create: XOR<MstTaskCreateWithoutSpaceInput, MstTaskUncheckedCreateWithoutSpaceInput>
  }

  export type MstTaskUpdateWithWhereUniqueWithoutSpaceInput = {
    where: MstTaskWhereUniqueInput
    data: XOR<MstTaskUpdateWithoutSpaceInput, MstTaskUncheckedUpdateWithoutSpaceInput>
  }

  export type MstTaskUpdateManyWithWhereWithoutSpaceInput = {
    where: MstTaskScalarWhereInput
    data: XOR<MstTaskUpdateManyMutationInput, MstTaskUncheckedUpdateManyWithoutSpaceInput>
  }

  export type MstIntUpsertWithWhereUniqueWithoutSpaceInput = {
    where: MstIntWhereUniqueInput
    update: XOR<MstIntUpdateWithoutSpaceInput, MstIntUncheckedUpdateWithoutSpaceInput>
    create: XOR<MstIntCreateWithoutSpaceInput, MstIntUncheckedCreateWithoutSpaceInput>
  }

  export type MstIntUpdateWithWhereUniqueWithoutSpaceInput = {
    where: MstIntWhereUniqueInput
    data: XOR<MstIntUpdateWithoutSpaceInput, MstIntUncheckedUpdateWithoutSpaceInput>
  }

  export type MstIntUpdateManyWithWhereWithoutSpaceInput = {
    where: MstIntScalarWhereInput
    data: XOR<MstIntUpdateManyMutationInput, MstIntUncheckedUpdateManyWithoutSpaceInput>
  }

  export type MstUserCreateWithoutTasksInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutUsersInput
    linkedAuthUser?: UserCreateNestedOneWithoutMstUserInput
    ints?: MstIntCreateNestedManyWithoutUserInput
  }

  export type MstUserUncheckedCreateWithoutTasksInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAuthUser?: UserUncheckedCreateNestedOneWithoutMstUserInput
    ints?: MstIntUncheckedCreateNestedManyWithoutUserInput
  }

  export type MstUserCreateOrConnectWithoutTasksInput = {
    where: MstUserWhereUniqueInput
    create: XOR<MstUserCreateWithoutTasksInput, MstUserUncheckedCreateWithoutTasksInput>
  }

  export type MstSpaceCreateWithoutTasksInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutSpacesInput
    ints?: MstIntCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceUncheckedCreateWithoutTasksInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    ints?: MstIntUncheckedCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceCreateOrConnectWithoutTasksInput = {
    where: MstSpaceWhereUniqueInput
    create: XOR<MstSpaceCreateWithoutTasksInput, MstSpaceUncheckedCreateWithoutTasksInput>
  }

  export type MstTaskAssigneeCreateWithoutTaskInput = {
    id: string
    assigneeId: string
    assigneeName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskAssigneeUncheckedCreateWithoutTaskInput = {
    id: string
    assigneeId: string
    assigneeName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskAssigneeCreateOrConnectWithoutTaskInput = {
    where: MstTaskAssigneeWhereUniqueInput
    create: XOR<MstTaskAssigneeCreateWithoutTaskInput, MstTaskAssigneeUncheckedCreateWithoutTaskInput>
  }

  export type MstTaskAssigneeCreateManyTaskInputEnvelope = {
    data: MstTaskAssigneeCreateManyTaskInput | MstTaskAssigneeCreateManyTaskInput[]
    skipDuplicates?: boolean
  }

  export type MstUserUpsertWithoutTasksInput = {
    update: XOR<MstUserUpdateWithoutTasksInput, MstUserUncheckedUpdateWithoutTasksInput>
    create: XOR<MstUserCreateWithoutTasksInput, MstUserUncheckedCreateWithoutTasksInput>
    where?: MstUserWhereInput
  }

  export type MstUserUpdateToOneWithWhereWithoutTasksInput = {
    where?: MstUserWhereInput
    data: XOR<MstUserUpdateWithoutTasksInput, MstUserUncheckedUpdateWithoutTasksInput>
  }

  export type MstUserUpdateWithoutTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutUsersNestedInput
    linkedAuthUser?: UserUpdateOneWithoutMstUserNestedInput
    ints?: MstIntUpdateManyWithoutUserNestedInput
  }

  export type MstUserUncheckedUpdateWithoutTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAuthUser?: UserUncheckedUpdateOneWithoutMstUserNestedInput
    ints?: MstIntUncheckedUpdateManyWithoutUserNestedInput
  }

  export type MstSpaceUpsertWithoutTasksInput = {
    update: XOR<MstSpaceUpdateWithoutTasksInput, MstSpaceUncheckedUpdateWithoutTasksInput>
    create: XOR<MstSpaceCreateWithoutTasksInput, MstSpaceUncheckedCreateWithoutTasksInput>
    where?: MstSpaceWhereInput
  }

  export type MstSpaceUpdateToOneWithWhereWithoutTasksInput = {
    where?: MstSpaceWhereInput
    data: XOR<MstSpaceUpdateWithoutTasksInput, MstSpaceUncheckedUpdateWithoutTasksInput>
  }

  export type MstSpaceUpdateWithoutTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutSpacesNestedInput
    ints?: MstIntUpdateManyWithoutSpaceNestedInput
  }

  export type MstSpaceUncheckedUpdateWithoutTasksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ints?: MstIntUncheckedUpdateManyWithoutSpaceNestedInput
  }

  export type MstTaskAssigneeUpsertWithWhereUniqueWithoutTaskInput = {
    where: MstTaskAssigneeWhereUniqueInput
    update: XOR<MstTaskAssigneeUpdateWithoutTaskInput, MstTaskAssigneeUncheckedUpdateWithoutTaskInput>
    create: XOR<MstTaskAssigneeCreateWithoutTaskInput, MstTaskAssigneeUncheckedCreateWithoutTaskInput>
  }

  export type MstTaskAssigneeUpdateWithWhereUniqueWithoutTaskInput = {
    where: MstTaskAssigneeWhereUniqueInput
    data: XOR<MstTaskAssigneeUpdateWithoutTaskInput, MstTaskAssigneeUncheckedUpdateWithoutTaskInput>
  }

  export type MstTaskAssigneeUpdateManyWithWhereWithoutTaskInput = {
    where: MstTaskAssigneeScalarWhereInput
    data: XOR<MstTaskAssigneeUpdateManyMutationInput, MstTaskAssigneeUncheckedUpdateManyWithoutTaskInput>
  }

  export type MstTaskAssigneeScalarWhereInput = {
    AND?: MstTaskAssigneeScalarWhereInput | MstTaskAssigneeScalarWhereInput[]
    OR?: MstTaskAssigneeScalarWhereInput[]
    NOT?: MstTaskAssigneeScalarWhereInput | MstTaskAssigneeScalarWhereInput[]
    id?: StringFilter<"MstTaskAssignee"> | string
    taskId?: StringFilter<"MstTaskAssignee"> | string
    assigneeId?: StringFilter<"MstTaskAssignee"> | string
    assigneeName?: StringNullableFilter<"MstTaskAssignee"> | string | null
    spaceId?: StringNullableFilter<"MstTaskAssignee"> | string | null
    spaceName?: StringNullableFilter<"MstTaskAssignee"> | string | null
    createdAt?: DateTimeFilter<"MstTaskAssignee"> | Date | string
    updatedAt?: DateTimeFilter<"MstTaskAssignee"> | Date | string
  }

  export type MstTaskCreateWithoutAssigneesInput = {
    id: string
    taskName: string
    assignee?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assigneeUser?: MstUserCreateNestedOneWithoutTasksInput
    space?: MstSpaceCreateNestedOneWithoutTasksInput
  }

  export type MstTaskUncheckedCreateWithoutAssigneesInput = {
    id: string
    taskName: string
    assignee?: string | null
    assigneeId?: string | null
    spaceId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskCreateOrConnectWithoutAssigneesInput = {
    where: MstTaskWhereUniqueInput
    create: XOR<MstTaskCreateWithoutAssigneesInput, MstTaskUncheckedCreateWithoutAssigneesInput>
  }

  export type MstTaskUpsertWithoutAssigneesInput = {
    update: XOR<MstTaskUpdateWithoutAssigneesInput, MstTaskUncheckedUpdateWithoutAssigneesInput>
    create: XOR<MstTaskCreateWithoutAssigneesInput, MstTaskUncheckedCreateWithoutAssigneesInput>
    where?: MstTaskWhereInput
  }

  export type MstTaskUpdateToOneWithWhereWithoutAssigneesInput = {
    where?: MstTaskWhereInput
    data: XOR<MstTaskUpdateWithoutAssigneesInput, MstTaskUncheckedUpdateWithoutAssigneesInput>
  }

  export type MstTaskUpdateWithoutAssigneesInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assigneeUser?: MstUserUpdateOneWithoutTasksNestedInput
    space?: MstSpaceUpdateOneWithoutTasksNestedInput
  }

  export type MstTaskUncheckedUpdateWithoutAssigneesInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstUserCreateWithoutIntsInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutUsersInput
    linkedAuthUser?: UserCreateNestedOneWithoutMstUserInput
    tasks?: MstTaskCreateNestedManyWithoutAssigneeUserInput
  }

  export type MstUserUncheckedCreateWithoutIntsInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAuthUser?: UserUncheckedCreateNestedOneWithoutMstUserInput
    tasks?: MstTaskUncheckedCreateNestedManyWithoutAssigneeUserInput
  }

  export type MstUserCreateOrConnectWithoutIntsInput = {
    where: MstUserWhereUniqueInput
    create: XOR<MstUserCreateWithoutIntsInput, MstUserUncheckedCreateWithoutIntsInput>
  }

  export type MstSpaceCreateWithoutIntsInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutSpacesInput
    tasks?: MstTaskCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceUncheckedCreateWithoutIntsInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: MstTaskUncheckedCreateNestedManyWithoutSpaceInput
  }

  export type MstSpaceCreateOrConnectWithoutIntsInput = {
    where: MstSpaceWhereUniqueInput
    create: XOR<MstSpaceCreateWithoutIntsInput, MstSpaceUncheckedCreateWithoutIntsInput>
  }

  export type MstUserUpsertWithoutIntsInput = {
    update: XOR<MstUserUpdateWithoutIntsInput, MstUserUncheckedUpdateWithoutIntsInput>
    create: XOR<MstUserCreateWithoutIntsInput, MstUserUncheckedCreateWithoutIntsInput>
    where?: MstUserWhereInput
  }

  export type MstUserUpdateToOneWithWhereWithoutIntsInput = {
    where?: MstUserWhereInput
    data: XOR<MstUserUpdateWithoutIntsInput, MstUserUncheckedUpdateWithoutIntsInput>
  }

  export type MstUserUpdateWithoutIntsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutUsersNestedInput
    linkedAuthUser?: UserUpdateOneWithoutMstUserNestedInput
    tasks?: MstTaskUpdateManyWithoutAssigneeUserNestedInput
  }

  export type MstUserUncheckedUpdateWithoutIntsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAuthUser?: UserUncheckedUpdateOneWithoutMstUserNestedInput
    tasks?: MstTaskUncheckedUpdateManyWithoutAssigneeUserNestedInput
  }

  export type MstSpaceUpsertWithoutIntsInput = {
    update: XOR<MstSpaceUpdateWithoutIntsInput, MstSpaceUncheckedUpdateWithoutIntsInput>
    create: XOR<MstSpaceCreateWithoutIntsInput, MstSpaceUncheckedCreateWithoutIntsInput>
    where?: MstSpaceWhereInput
  }

  export type MstSpaceUpdateToOneWithWhereWithoutIntsInput = {
    where?: MstSpaceWhereInput
    data: XOR<MstSpaceUpdateWithoutIntsInput, MstSpaceUncheckedUpdateWithoutIntsInput>
  }

  export type MstSpaceUpdateWithoutIntsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutSpacesNestedInput
    tasks?: MstTaskUpdateManyWithoutSpaceNestedInput
  }

  export type MstSpaceUncheckedUpdateWithoutIntsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: MstTaskUncheckedUpdateManyWithoutSpaceNestedInput
  }

  export type UserCreateWithoutPostsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    mstUser?: MstUserCreateNestedOneWithoutLinkedAuthUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPostsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserId?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPostsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
  }

  export type UserUpsertWithoutPostsInput = {
    update: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPostsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
  }

  export type UserUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mstUser?: MstUserUpdateOneWithoutLinkedAuthUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserId?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    mstUser?: MstUserCreateNestedOneWithoutLinkedAuthUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserId?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
  }

  export type UserUpsertWithoutAccountsInput = {
    update: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mstUser?: MstUserUpdateOneWithoutLinkedAuthUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserId?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    mstUser?: MstUserCreateNestedOneWithoutLinkedAuthUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    mstUserId?: string | null
    mstUserLinkSkippedAt?: Date | string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mstUser?: MstUserUpdateOneWithoutLinkedAuthUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserId?: NullableStringFieldUpdateOperationsInput | string | null
    mstUserLinkSkippedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type MstUserCreateWithoutLinkedAuthUserInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    mstTeam?: MstTeamCreateNestedOneWithoutUsersInput
    tasks?: MstTaskCreateNestedManyWithoutAssigneeUserInput
    ints?: MstIntCreateNestedManyWithoutUserInput
  }

  export type MstUserUncheckedCreateWithoutLinkedAuthUserInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    mstTeamId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    tasks?: MstTaskUncheckedCreateNestedManyWithoutAssigneeUserInput
    ints?: MstIntUncheckedCreateNestedManyWithoutUserInput
  }

  export type MstUserCreateOrConnectWithoutLinkedAuthUserInput = {
    where: MstUserWhereUniqueInput
    create: XOR<MstUserCreateWithoutLinkedAuthUserInput, MstUserUncheckedCreateWithoutLinkedAuthUserInput>
  }

  export type AccountCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUncheckedCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountCreateOrConnectWithoutUserInput = {
    where: AccountWhereUniqueInput
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountCreateManyUserInputEnvelope = {
    data: AccountCreateManyUserInput | AccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PostCreateWithoutCreatedByInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostUncheckedCreateWithoutCreatedByInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostCreateOrConnectWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput>
  }

  export type PostCreateManyCreatedByInputEnvelope = {
    data: PostCreateManyCreatedByInput | PostCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type MstUserUpsertWithoutLinkedAuthUserInput = {
    update: XOR<MstUserUpdateWithoutLinkedAuthUserInput, MstUserUncheckedUpdateWithoutLinkedAuthUserInput>
    create: XOR<MstUserCreateWithoutLinkedAuthUserInput, MstUserUncheckedCreateWithoutLinkedAuthUserInput>
    where?: MstUserWhereInput
  }

  export type MstUserUpdateToOneWithWhereWithoutLinkedAuthUserInput = {
    where?: MstUserWhereInput
    data: XOR<MstUserUpdateWithoutLinkedAuthUserInput, MstUserUncheckedUpdateWithoutLinkedAuthUserInput>
  }

  export type MstUserUpdateWithoutLinkedAuthUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mstTeam?: MstTeamUpdateOneWithoutUsersNestedInput
    tasks?: MstTaskUpdateManyWithoutAssigneeUserNestedInput
    ints?: MstIntUpdateManyWithoutUserNestedInput
  }

  export type MstUserUncheckedUpdateWithoutLinkedAuthUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mstTeamId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: MstTaskUncheckedUpdateManyWithoutAssigneeUserNestedInput
    ints?: MstIntUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AccountUpsertWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    update: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountUpdateWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    data: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
  }

  export type AccountUpdateManyWithWhereWithoutUserInput = {
    where: AccountScalarWhereInput
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyWithoutUserInput>
  }

  export type AccountScalarWhereInput = {
    AND?: AccountScalarWhereInput | AccountScalarWhereInput[]
    OR?: AccountScalarWhereInput[]
    NOT?: AccountScalarWhereInput | AccountScalarWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
  }

  export type PostUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    update: XOR<PostUpdateWithoutCreatedByInput, PostUncheckedUpdateWithoutCreatedByInput>
    create: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput>
  }

  export type PostUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    data: XOR<PostUpdateWithoutCreatedByInput, PostUncheckedUpdateWithoutCreatedByInput>
  }

  export type PostUpdateManyWithWhereWithoutCreatedByInput = {
    where: PostScalarWhereInput
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type PostScalarWhereInput = {
    AND?: PostScalarWhereInput | PostScalarWhereInput[]
    OR?: PostScalarWhereInput[]
    NOT?: PostScalarWhereInput | PostScalarWhereInput[]
    id?: IntFilter<"Post"> | number
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
  }

  export type MstUserCreateManyMstTeamInput = {
    id: string
    name: string
    role?: string | null
    company?: string | null
    status?: string
    profilePictureUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstSpaceCreateManyMstTeamInput = {
    id: string
    name: string
    key?: string | null
    owner?: string | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstUserUpdateWithoutMstTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAuthUser?: UserUpdateOneWithoutMstUserNestedInput
    tasks?: MstTaskUpdateManyWithoutAssigneeUserNestedInput
    ints?: MstIntUpdateManyWithoutUserNestedInput
  }

  export type MstUserUncheckedUpdateWithoutMstTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAuthUser?: UserUncheckedUpdateOneWithoutMstUserNestedInput
    tasks?: MstTaskUncheckedUpdateManyWithoutAssigneeUserNestedInput
    ints?: MstIntUncheckedUpdateManyWithoutUserNestedInput
  }

  export type MstUserUncheckedUpdateManyWithoutMstTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: NullableStringFieldUpdateOperationsInput | string | null
    company?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    profilePictureUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstSpaceUpdateWithoutMstTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: MstTaskUpdateManyWithoutSpaceNestedInput
    ints?: MstIntUpdateManyWithoutSpaceNestedInput
  }

  export type MstSpaceUncheckedUpdateWithoutMstTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tasks?: MstTaskUncheckedUpdateManyWithoutSpaceNestedInput
    ints?: MstIntUncheckedUpdateManyWithoutSpaceNestedInput
  }

  export type MstSpaceUncheckedUpdateManyWithoutMstTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    key?: NullableStringFieldUpdateOperationsInput | string | null
    owner?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskCreateManyAssigneeUserInput = {
    id: string
    taskName: string
    assignee?: string | null
    spaceId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstIntCreateManyUserInput = {
    id?: number
    pulledAt?: Date | string
    userName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
  }

  export type MstTaskUpdateWithoutAssigneeUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    space?: MstSpaceUpdateOneWithoutTasksNestedInput
    assignees?: MstTaskAssigneeUpdateManyWithoutTaskNestedInput
  }

  export type MstTaskUncheckedUpdateWithoutAssigneeUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignees?: MstTaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput
  }

  export type MstTaskUncheckedUpdateManyWithoutAssigneeUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstIntUpdateWithoutUserInput = {
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    space?: MstSpaceUpdateOneWithoutIntsNestedInput
  }

  export type MstIntUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MstIntUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MstTaskCreateManySpaceInput = {
    id: string
    taskName: string
    assignee?: string | null
    assigneeId?: string | null
    startDate?: Date | string | null
    dueDate?: Date | string | null
    priority?: string | null
    status?: string | null
    actualPoint?: number
    estimatePoint?: number
    timeTrackedMs?: number
    url?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstIntCreateManySpaceInput = {
    id?: number
    pulledAt?: Date | string
    userId?: string | null
    userName?: string | null
    spaceName?: string | null
    month?: number | null
    year?: number | null
    recordCount?: number | null
    note?: string | null
  }

  export type MstTaskUpdateWithoutSpaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assigneeUser?: MstUserUpdateOneWithoutTasksNestedInput
    assignees?: MstTaskAssigneeUpdateManyWithoutTaskNestedInput
  }

  export type MstTaskUncheckedUpdateWithoutSpaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignees?: MstTaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput
  }

  export type MstTaskUncheckedUpdateManyWithoutSpaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskName?: StringFieldUpdateOperationsInput | string
    assignee?: NullableStringFieldUpdateOperationsInput | string | null
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    priority?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
    actualPoint?: FloatFieldUpdateOperationsInput | number
    estimatePoint?: FloatFieldUpdateOperationsInput | number
    timeTrackedMs?: IntFieldUpdateOperationsInput | number
    url?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstIntUpdateWithoutSpaceInput = {
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    user?: MstUserUpdateOneWithoutIntsNestedInput
  }

  export type MstIntUncheckedUpdateWithoutSpaceInput = {
    id?: IntFieldUpdateOperationsInput | number
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MstIntUncheckedUpdateManyWithoutSpaceInput = {
    id?: IntFieldUpdateOperationsInput | number
    pulledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    userName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    month?: NullableIntFieldUpdateOperationsInput | number | null
    year?: NullableIntFieldUpdateOperationsInput | number | null
    recordCount?: NullableIntFieldUpdateOperationsInput | number | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MstTaskAssigneeCreateManyTaskInput = {
    id: string
    assigneeId: string
    assigneeName?: string | null
    spaceId?: string | null
    spaceName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MstTaskAssigneeUpdateWithoutTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskAssigneeUncheckedUpdateWithoutTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MstTaskAssigneeUncheckedUpdateManyWithoutTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    assigneeId?: StringFieldUpdateOperationsInput | string
    assigneeName?: NullableStringFieldUpdateOperationsInput | string | null
    spaceId?: NullableStringFieldUpdateOperationsInput | string | null
    spaceName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountCreateManyUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type SessionCreateManyUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type PostCreateManyCreatedByInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUpdateWithoutCreatedByInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateWithoutCreatedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyWithoutCreatedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}