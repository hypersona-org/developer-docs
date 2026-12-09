/**
 * Public surface TypeDoc reads. This file is not a runtime entry.
 * It re-exports the package entry points in packages/sdk/package.json and the typegen bin.
 */
export {
  ClientViolationError,
  createClient,
  findOrCreateContainer,
  inParallel,
  Lws,
  LwsError,
  links,
  ShapeMismatchError,
  UnsupportedShapeError,
  OAuthError,
  OAuthSession,
  bearerFetch,
  buildAuthorizationRequest,
  createAuthorizationMaterial,
  discover,
  exchangeCode,
  findStorage,
  parseCallback,
  resourceMetadataFromChallenge,
} from '../../packages/sdk/src/index.js'
export type {
  Client,
  ClientOptions,
  Collection,
  Contents,
  Entity,
  Remembered,
  ShapeOptions,
  TitledContainer,
  Fetched,
  ListingPage,
  Member,
  DenialCode,
  Problem,
  ServerViolation,
  Storage,
  StorageNotification,
  Subscription,
  ListenOptions,
  FollowOptions,
  WebhookSubscription,
  ShapeMismatchCode,
  PropertyBinding,
  PropertyKind,
  ShapeBinding,
  AccessRequest,
  AuthorizationRequest,
  CallbackExpectations,
  Connection,
  Discovery,
  DiscoverOptions,
  ExchangeOptions,
  IssuerMetadata,
  OAuthErrorCode,
  PkceMaterial,
  ProtectedResourceMetadata,
  SessionOptions,
  SessionStore,
  Token,
  TokenSource,
} from '../../packages/sdk/src/index.js'
export {
  CONNECT_ELEMENT_TAG,
  CONNECT_ERROR_EVENT,
  CONNECT_EVENT,
  CONNECT_LABEL,
  attachConnect,
  connectButtonCss,
  connectGlyph,
  defineConnectButton,
  isConnectVariant,
} from '../../packages/sdk/src/connect.js'
export type { ConnectErrorDetail, ConnectOptions, ConnectStarter, ConnectVariant } from '../../packages/sdk/src/connect.js'
export { compileValidator } from '../../packages/sdk/src/validate.js'
export type { Violation } from '../../packages/sdk/src/validate.js'
export { generateShapeModule } from '../../packages/sdk/src/typegen.js'
export type { TypegenInput } from '../../packages/sdk/src/typegen.js'
export { parseArgs, run } from '../../packages/sdk/src/cli.js'
export { todoShape } from '../../packages/sdk/src/generated/todo.js'
export type { Todo, TodoActionStatus } from '../../packages/sdk/src/generated/todo.js'
