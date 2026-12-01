# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetCurrentUser*](#getcurrentuser)
  - [*ListUsers*](#listusers)
  - [*GetJournalEntry*](#getjournalentry)
  - [*ListMyJournalEntries*](#listmyjournalentries)
  - [*GetProfessionalProfile*](#getprofessionalprofile)
  - [*ListProfessionalProfiles*](#listprofessionalprofiles)
  - [*GetAppointment*](#getappointment)
  - [*ListMyAppointments*](#listmyappointments)
  - [*GetSessionNote*](#getsessionnote)
  - [*ListSessionNotes*](#listsessionnotes)
  - [*GetResource*](#getresource)
  - [*ListResources*](#listresources)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*DeleteUser*](#deleteuser)
  - [*CreateJournalEntry*](#createjournalentry)
  - [*UpdateJournalEntry*](#updatejournalentry)
  - [*DeleteJournalEntry*](#deletejournalentry)
  - [*CreateProfessionalProfile*](#createprofessionalprofile)
  - [*UpdateProfessionalProfile*](#updateprofessionalprofile)
  - [*DeleteProfessionalProfile*](#deleteprofessionalprofile)
  - [*CreateAppointment*](#createappointment)
  - [*UpdateAppointmentStatus*](#updateappointmentstatus)
  - [*DeleteAppointment*](#deleteappointment)
  - [*CreateSessionNote*](#createsessionnote)
  - [*UpdateSessionNote*](#updatesessionnote)
  - [*DeleteSessionNote*](#deletesessionnote)
  - [*CreateResource*](#createresource)
  - [*UpdateResource*](#updateresource)
  - [*DeleteResource*](#deleteresource)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetCurrentUser
You can execute the `GetCurrentUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCurrentUser(options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserRef:
```typescript
const name = getCurrentUserRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUser` query has no variables.
### Return Type
Recall that executing the `GetCurrentUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserData {
  user?: {
    name: string;
    email: string;
    bio?: string | null;
  };
}
```
### Using `GetCurrentUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUser } from '@dataconnect/generated';


// Call the `getCurrentUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getCurrentUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetCurrentUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserRef } from '@dataconnect/generated';


// Call the `getCurrentUserRef()` function to get a reference to the query.
const ref = getCurrentUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersData {
  users: ({
    name: string;
    specialty?: string | null;
  })[];
}
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetJournalEntry
You can execute the `GetJournalEntry` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getJournalEntry(vars: GetJournalEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetJournalEntryData, GetJournalEntryVariables>;

interface GetJournalEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetJournalEntryVariables): QueryRef<GetJournalEntryData, GetJournalEntryVariables>;
}
export const getJournalEntryRef: GetJournalEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getJournalEntry(dc: DataConnect, vars: GetJournalEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetJournalEntryData, GetJournalEntryVariables>;

interface GetJournalEntryRef {
  ...
  (dc: DataConnect, vars: GetJournalEntryVariables): QueryRef<GetJournalEntryData, GetJournalEntryVariables>;
}
export const getJournalEntryRef: GetJournalEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getJournalEntryRef:
```typescript
const name = getJournalEntryRef.operationName;
console.log(name);
```

### Variables
The `GetJournalEntry` query requires an argument of type `GetJournalEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetJournalEntryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetJournalEntry` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetJournalEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetJournalEntryData {
  journalEntry?: {
    content: string;
    moodScore: number;
  };
}
```
### Using `GetJournalEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getJournalEntry, GetJournalEntryVariables } from '@dataconnect/generated';

// The `GetJournalEntry` query requires an argument of type `GetJournalEntryVariables`:
const getJournalEntryVars: GetJournalEntryVariables = {
  id: ..., 
};

// Call the `getJournalEntry()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getJournalEntry(getJournalEntryVars);
// Variables can be defined inline as well.
const { data } = await getJournalEntry({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getJournalEntry(dataConnect, getJournalEntryVars);

console.log(data.journalEntry);

// Or, you can use the `Promise` API.
getJournalEntry(getJournalEntryVars).then((response) => {
  const data = response.data;
  console.log(data.journalEntry);
});
```

### Using `GetJournalEntry`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getJournalEntryRef, GetJournalEntryVariables } from '@dataconnect/generated';

// The `GetJournalEntry` query requires an argument of type `GetJournalEntryVariables`:
const getJournalEntryVars: GetJournalEntryVariables = {
  id: ..., 
};

// Call the `getJournalEntryRef()` function to get a reference to the query.
const ref = getJournalEntryRef(getJournalEntryVars);
// Variables can be defined inline as well.
const ref = getJournalEntryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getJournalEntryRef(dataConnect, getJournalEntryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.journalEntry);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.journalEntry);
});
```

## ListMyJournalEntries
You can execute the `ListMyJournalEntries` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyJournalEntries(options?: ExecuteQueryOptions): QueryPromise<ListMyJournalEntriesData, undefined>;

interface ListMyJournalEntriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyJournalEntriesData, undefined>;
}
export const listMyJournalEntriesRef: ListMyJournalEntriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyJournalEntries(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyJournalEntriesData, undefined>;

interface ListMyJournalEntriesRef {
  ...
  (dc: DataConnect): QueryRef<ListMyJournalEntriesData, undefined>;
}
export const listMyJournalEntriesRef: ListMyJournalEntriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyJournalEntriesRef:
```typescript
const name = listMyJournalEntriesRef.operationName;
console.log(name);
```

### Variables
The `ListMyJournalEntries` query has no variables.
### Return Type
Recall that executing the `ListMyJournalEntries` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyJournalEntriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyJournalEntriesData {
  journalEntries: ({
    content: string;
    createdAt?: TimestampString | null;
  })[];
}
```
### Using `ListMyJournalEntries`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyJournalEntries } from '@dataconnect/generated';


// Call the `listMyJournalEntries()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyJournalEntries();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyJournalEntries(dataConnect);

console.log(data.journalEntries);

// Or, you can use the `Promise` API.
listMyJournalEntries().then((response) => {
  const data = response.data;
  console.log(data.journalEntries);
});
```

### Using `ListMyJournalEntries`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyJournalEntriesRef } from '@dataconnect/generated';


// Call the `listMyJournalEntriesRef()` function to get a reference to the query.
const ref = listMyJournalEntriesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyJournalEntriesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.journalEntries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.journalEntries);
});
```

## GetProfessionalProfile
You can execute the `GetProfessionalProfile` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProfessionalProfile(vars: GetProfessionalProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetProfessionalProfileData, GetProfessionalProfileVariables>;

interface GetProfessionalProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProfessionalProfileVariables): QueryRef<GetProfessionalProfileData, GetProfessionalProfileVariables>;
}
export const getProfessionalProfileRef: GetProfessionalProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProfessionalProfile(dc: DataConnect, vars: GetProfessionalProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetProfessionalProfileData, GetProfessionalProfileVariables>;

interface GetProfessionalProfileRef {
  ...
  (dc: DataConnect, vars: GetProfessionalProfileVariables): QueryRef<GetProfessionalProfileData, GetProfessionalProfileVariables>;
}
export const getProfessionalProfileRef: GetProfessionalProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProfessionalProfileRef:
```typescript
const name = getProfessionalProfileRef.operationName;
console.log(name);
```

### Variables
The `GetProfessionalProfile` query requires an argument of type `GetProfessionalProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProfessionalProfileVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetProfessionalProfile` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProfessionalProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProfessionalProfileData {
  professionalProfile?: {
    hourlyRate: number;
    rating?: number | null;
  };
}
```
### Using `GetProfessionalProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProfessionalProfile, GetProfessionalProfileVariables } from '@dataconnect/generated';

// The `GetProfessionalProfile` query requires an argument of type `GetProfessionalProfileVariables`:
const getProfessionalProfileVars: GetProfessionalProfileVariables = {
  id: ..., 
};

// Call the `getProfessionalProfile()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProfessionalProfile(getProfessionalProfileVars);
// Variables can be defined inline as well.
const { data } = await getProfessionalProfile({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProfessionalProfile(dataConnect, getProfessionalProfileVars);

console.log(data.professionalProfile);

// Or, you can use the `Promise` API.
getProfessionalProfile(getProfessionalProfileVars).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile);
});
```

### Using `GetProfessionalProfile`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProfessionalProfileRef, GetProfessionalProfileVariables } from '@dataconnect/generated';

// The `GetProfessionalProfile` query requires an argument of type `GetProfessionalProfileVariables`:
const getProfessionalProfileVars: GetProfessionalProfileVariables = {
  id: ..., 
};

// Call the `getProfessionalProfileRef()` function to get a reference to the query.
const ref = getProfessionalProfileRef(getProfessionalProfileVars);
// Variables can be defined inline as well.
const ref = getProfessionalProfileRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProfessionalProfileRef(dataConnect, getProfessionalProfileVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.professionalProfile);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile);
});
```

## ListProfessionalProfiles
You can execute the `ListProfessionalProfiles` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProfessionalProfiles(options?: ExecuteQueryOptions): QueryPromise<ListProfessionalProfilesData, undefined>;

interface ListProfessionalProfilesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProfessionalProfilesData, undefined>;
}
export const listProfessionalProfilesRef: ListProfessionalProfilesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProfessionalProfiles(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProfessionalProfilesData, undefined>;

interface ListProfessionalProfilesRef {
  ...
  (dc: DataConnect): QueryRef<ListProfessionalProfilesData, undefined>;
}
export const listProfessionalProfilesRef: ListProfessionalProfilesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProfessionalProfilesRef:
```typescript
const name = listProfessionalProfilesRef.operationName;
console.log(name);
```

### Variables
The `ListProfessionalProfiles` query has no variables.
### Return Type
Recall that executing the `ListProfessionalProfiles` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProfessionalProfilesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProfessionalProfilesData {
  professionalProfiles: ({
    user: {
      name: string;
    };
    hourlyRate: number;
  })[];
}
```
### Using `ListProfessionalProfiles`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProfessionalProfiles } from '@dataconnect/generated';


// Call the `listProfessionalProfiles()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProfessionalProfiles();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProfessionalProfiles(dataConnect);

console.log(data.professionalProfiles);

// Or, you can use the `Promise` API.
listProfessionalProfiles().then((response) => {
  const data = response.data;
  console.log(data.professionalProfiles);
});
```

### Using `ListProfessionalProfiles`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProfessionalProfilesRef } from '@dataconnect/generated';


// Call the `listProfessionalProfilesRef()` function to get a reference to the query.
const ref = listProfessionalProfilesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProfessionalProfilesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.professionalProfiles);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.professionalProfiles);
});
```

## GetAppointment
You can execute the `GetAppointment` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAppointment(vars: GetAppointmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAppointmentData, GetAppointmentVariables>;

interface GetAppointmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAppointmentVariables): QueryRef<GetAppointmentData, GetAppointmentVariables>;
}
export const getAppointmentRef: GetAppointmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAppointment(dc: DataConnect, vars: GetAppointmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAppointmentData, GetAppointmentVariables>;

interface GetAppointmentRef {
  ...
  (dc: DataConnect, vars: GetAppointmentVariables): QueryRef<GetAppointmentData, GetAppointmentVariables>;
}
export const getAppointmentRef: GetAppointmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAppointmentRef:
```typescript
const name = getAppointmentRef.operationName;
console.log(name);
```

### Variables
The `GetAppointment` query requires an argument of type `GetAppointmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAppointmentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetAppointment` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAppointmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAppointmentData {
  appointment?: {
    dateTime: TimestampString;
    status: string;
  };
}
```
### Using `GetAppointment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAppointment, GetAppointmentVariables } from '@dataconnect/generated';

// The `GetAppointment` query requires an argument of type `GetAppointmentVariables`:
const getAppointmentVars: GetAppointmentVariables = {
  id: ..., 
};

// Call the `getAppointment()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAppointment(getAppointmentVars);
// Variables can be defined inline as well.
const { data } = await getAppointment({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAppointment(dataConnect, getAppointmentVars);

console.log(data.appointment);

// Or, you can use the `Promise` API.
getAppointment(getAppointmentVars).then((response) => {
  const data = response.data;
  console.log(data.appointment);
});
```

### Using `GetAppointment`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAppointmentRef, GetAppointmentVariables } from '@dataconnect/generated';

// The `GetAppointment` query requires an argument of type `GetAppointmentVariables`:
const getAppointmentVars: GetAppointmentVariables = {
  id: ..., 
};

// Call the `getAppointmentRef()` function to get a reference to the query.
const ref = getAppointmentRef(getAppointmentVars);
// Variables can be defined inline as well.
const ref = getAppointmentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAppointmentRef(dataConnect, getAppointmentVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.appointment);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.appointment);
});
```

## ListMyAppointments
You can execute the `ListMyAppointments` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyAppointments(options?: ExecuteQueryOptions): QueryPromise<ListMyAppointmentsData, undefined>;

interface ListMyAppointmentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyAppointmentsData, undefined>;
}
export const listMyAppointmentsRef: ListMyAppointmentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyAppointments(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyAppointmentsData, undefined>;

interface ListMyAppointmentsRef {
  ...
  (dc: DataConnect): QueryRef<ListMyAppointmentsData, undefined>;
}
export const listMyAppointmentsRef: ListMyAppointmentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyAppointmentsRef:
```typescript
const name = listMyAppointmentsRef.operationName;
console.log(name);
```

### Variables
The `ListMyAppointments` query has no variables.
### Return Type
Recall that executing the `ListMyAppointments` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyAppointmentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyAppointmentsData {
  appointments: ({
    dateTime: TimestampString;
    status: string;
  })[];
}
```
### Using `ListMyAppointments`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyAppointments } from '@dataconnect/generated';


// Call the `listMyAppointments()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyAppointments();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyAppointments(dataConnect);

console.log(data.appointments);

// Or, you can use the `Promise` API.
listMyAppointments().then((response) => {
  const data = response.data;
  console.log(data.appointments);
});
```

### Using `ListMyAppointments`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyAppointmentsRef } from '@dataconnect/generated';


// Call the `listMyAppointmentsRef()` function to get a reference to the query.
const ref = listMyAppointmentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyAppointmentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.appointments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.appointments);
});
```

## GetSessionNote
You can execute the `GetSessionNote` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSessionNote(vars: GetSessionNoteVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionNoteData, GetSessionNoteVariables>;

interface GetSessionNoteRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSessionNoteVariables): QueryRef<GetSessionNoteData, GetSessionNoteVariables>;
}
export const getSessionNoteRef: GetSessionNoteRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSessionNote(dc: DataConnect, vars: GetSessionNoteVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionNoteData, GetSessionNoteVariables>;

interface GetSessionNoteRef {
  ...
  (dc: DataConnect, vars: GetSessionNoteVariables): QueryRef<GetSessionNoteData, GetSessionNoteVariables>;
}
export const getSessionNoteRef: GetSessionNoteRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSessionNoteRef:
```typescript
const name = getSessionNoteRef.operationName;
console.log(name);
```

### Variables
The `GetSessionNote` query requires an argument of type `GetSessionNoteVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSessionNoteVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetSessionNote` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSessionNoteData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSessionNoteData {
  sessionNote?: {
    content: string;
  };
}
```
### Using `GetSessionNote`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSessionNote, GetSessionNoteVariables } from '@dataconnect/generated';

// The `GetSessionNote` query requires an argument of type `GetSessionNoteVariables`:
const getSessionNoteVars: GetSessionNoteVariables = {
  id: ..., 
};

// Call the `getSessionNote()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSessionNote(getSessionNoteVars);
// Variables can be defined inline as well.
const { data } = await getSessionNote({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSessionNote(dataConnect, getSessionNoteVars);

console.log(data.sessionNote);

// Or, you can use the `Promise` API.
getSessionNote(getSessionNoteVars).then((response) => {
  const data = response.data;
  console.log(data.sessionNote);
});
```

### Using `GetSessionNote`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSessionNoteRef, GetSessionNoteVariables } from '@dataconnect/generated';

// The `GetSessionNote` query requires an argument of type `GetSessionNoteVariables`:
const getSessionNoteVars: GetSessionNoteVariables = {
  id: ..., 
};

// Call the `getSessionNoteRef()` function to get a reference to the query.
const ref = getSessionNoteRef(getSessionNoteVars);
// Variables can be defined inline as well.
const ref = getSessionNoteRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSessionNoteRef(dataConnect, getSessionNoteVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.sessionNote);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.sessionNote);
});
```

## ListSessionNotes
You can execute the `ListSessionNotes` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listSessionNotes(options?: ExecuteQueryOptions): QueryPromise<ListSessionNotesData, undefined>;

interface ListSessionNotesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSessionNotesData, undefined>;
}
export const listSessionNotesRef: ListSessionNotesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listSessionNotes(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListSessionNotesData, undefined>;

interface ListSessionNotesRef {
  ...
  (dc: DataConnect): QueryRef<ListSessionNotesData, undefined>;
}
export const listSessionNotesRef: ListSessionNotesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listSessionNotesRef:
```typescript
const name = listSessionNotesRef.operationName;
console.log(name);
```

### Variables
The `ListSessionNotes` query has no variables.
### Return Type
Recall that executing the `ListSessionNotes` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListSessionNotesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListSessionNotesData {
  sessionNotes: ({
    content: string;
    createdAt?: TimestampString | null;
  })[];
}
```
### Using `ListSessionNotes`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listSessionNotes } from '@dataconnect/generated';


// Call the `listSessionNotes()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listSessionNotes();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listSessionNotes(dataConnect);

console.log(data.sessionNotes);

// Or, you can use the `Promise` API.
listSessionNotes().then((response) => {
  const data = response.data;
  console.log(data.sessionNotes);
});
```

### Using `ListSessionNotes`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listSessionNotesRef } from '@dataconnect/generated';


// Call the `listSessionNotesRef()` function to get a reference to the query.
const ref = listSessionNotesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listSessionNotesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.sessionNotes);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.sessionNotes);
});
```

## GetResource
You can execute the `GetResource` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getResource(vars: GetResourceVariables, options?: ExecuteQueryOptions): QueryPromise<GetResourceData, GetResourceVariables>;

interface GetResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetResourceVariables): QueryRef<GetResourceData, GetResourceVariables>;
}
export const getResourceRef: GetResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getResource(dc: DataConnect, vars: GetResourceVariables, options?: ExecuteQueryOptions): QueryPromise<GetResourceData, GetResourceVariables>;

interface GetResourceRef {
  ...
  (dc: DataConnect, vars: GetResourceVariables): QueryRef<GetResourceData, GetResourceVariables>;
}
export const getResourceRef: GetResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getResourceRef:
```typescript
const name = getResourceRef.operationName;
console.log(name);
```

### Variables
The `GetResource` query requires an argument of type `GetResourceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetResourceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetResource` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetResourceData {
  resource?: {
    title: string;
    contentUrl: string;
  };
}
```
### Using `GetResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getResource, GetResourceVariables } from '@dataconnect/generated';

// The `GetResource` query requires an argument of type `GetResourceVariables`:
const getResourceVars: GetResourceVariables = {
  id: ..., 
};

// Call the `getResource()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getResource(getResourceVars);
// Variables can be defined inline as well.
const { data } = await getResource({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getResource(dataConnect, getResourceVars);

console.log(data.resource);

// Or, you can use the `Promise` API.
getResource(getResourceVars).then((response) => {
  const data = response.data;
  console.log(data.resource);
});
```

### Using `GetResource`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getResourceRef, GetResourceVariables } from '@dataconnect/generated';

// The `GetResource` query requires an argument of type `GetResourceVariables`:
const getResourceVars: GetResourceVariables = {
  id: ..., 
};

// Call the `getResourceRef()` function to get a reference to the query.
const ref = getResourceRef(getResourceVars);
// Variables can be defined inline as well.
const ref = getResourceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getResourceRef(dataConnect, getResourceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.resource);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.resource);
});
```

## ListResources
You can execute the `ListResources` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listResources(options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;

interface ListResourcesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListResourcesData, undefined>;
}
export const listResourcesRef: ListResourcesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listResources(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;

interface ListResourcesRef {
  ...
  (dc: DataConnect): QueryRef<ListResourcesData, undefined>;
}
export const listResourcesRef: ListResourcesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listResourcesRef:
```typescript
const name = listResourcesRef.operationName;
console.log(name);
```

### Variables
The `ListResources` query has no variables.
### Return Type
Recall that executing the `ListResources` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListResourcesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListResourcesData {
  resources: ({
    title: string;
    category?: string | null;
  })[];
}
```
### Using `ListResources`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listResources } from '@dataconnect/generated';


// Call the `listResources()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listResources();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listResources(dataConnect);

console.log(data.resources);

// Or, you can use the `Promise` API.
listResources().then((response) => {
  const data = response.data;
  console.log(data.resources);
});
```

### Using `ListResources`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listResourcesRef } from '@dataconnect/generated';


// Call the `listResourcesRef()` function to get a reference to the query.
const ref = listResourcesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listResourcesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.resources);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.resources);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation has no variables.
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser } from '@dataconnect/generated';


// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef } from '@dataconnect/generated';


// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  name: string;
  bio: string;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  name: ..., 
  bio: ..., 
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ name: ..., bio: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  name: ..., 
  bio: ..., 
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ name: ..., bio: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeleteUser
You can execute the `DeleteUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteUser(): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteUserRef:
```typescript
const name = deleteUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteUser` mutation has no variables.
### Return Type
Recall that executing the `DeleteUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteUser } from '@dataconnect/generated';


// Call the `deleteUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteUser(dataConnect);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteUser().then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteUserRef } from '@dataconnect/generated';


// Call the `deleteUserRef()` function to get a reference to the mutation.
const ref = deleteUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## CreateJournalEntry
You can execute the `CreateJournalEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createJournalEntry(vars: CreateJournalEntryVariables): MutationPromise<CreateJournalEntryData, CreateJournalEntryVariables>;

interface CreateJournalEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateJournalEntryVariables): MutationRef<CreateJournalEntryData, CreateJournalEntryVariables>;
}
export const createJournalEntryRef: CreateJournalEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createJournalEntry(dc: DataConnect, vars: CreateJournalEntryVariables): MutationPromise<CreateJournalEntryData, CreateJournalEntryVariables>;

interface CreateJournalEntryRef {
  ...
  (dc: DataConnect, vars: CreateJournalEntryVariables): MutationRef<CreateJournalEntryData, CreateJournalEntryVariables>;
}
export const createJournalEntryRef: CreateJournalEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createJournalEntryRef:
```typescript
const name = createJournalEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateJournalEntry` mutation requires an argument of type `CreateJournalEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateJournalEntryVariables {
  mood: number;
  content: string;
}
```
### Return Type
Recall that executing the `CreateJournalEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateJournalEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateJournalEntryData {
  journalEntry_insert: JournalEntry_Key;
}
```
### Using `CreateJournalEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createJournalEntry, CreateJournalEntryVariables } from '@dataconnect/generated';

// The `CreateJournalEntry` mutation requires an argument of type `CreateJournalEntryVariables`:
const createJournalEntryVars: CreateJournalEntryVariables = {
  mood: ..., 
  content: ..., 
};

// Call the `createJournalEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createJournalEntry(createJournalEntryVars);
// Variables can be defined inline as well.
const { data } = await createJournalEntry({ mood: ..., content: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createJournalEntry(dataConnect, createJournalEntryVars);

console.log(data.journalEntry_insert);

// Or, you can use the `Promise` API.
createJournalEntry(createJournalEntryVars).then((response) => {
  const data = response.data;
  console.log(data.journalEntry_insert);
});
```

### Using `CreateJournalEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createJournalEntryRef, CreateJournalEntryVariables } from '@dataconnect/generated';

// The `CreateJournalEntry` mutation requires an argument of type `CreateJournalEntryVariables`:
const createJournalEntryVars: CreateJournalEntryVariables = {
  mood: ..., 
  content: ..., 
};

// Call the `createJournalEntryRef()` function to get a reference to the mutation.
const ref = createJournalEntryRef(createJournalEntryVars);
// Variables can be defined inline as well.
const ref = createJournalEntryRef({ mood: ..., content: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createJournalEntryRef(dataConnect, createJournalEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.journalEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.journalEntry_insert);
});
```

## UpdateJournalEntry
You can execute the `UpdateJournalEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateJournalEntry(vars: UpdateJournalEntryVariables): MutationPromise<UpdateJournalEntryData, UpdateJournalEntryVariables>;

interface UpdateJournalEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateJournalEntryVariables): MutationRef<UpdateJournalEntryData, UpdateJournalEntryVariables>;
}
export const updateJournalEntryRef: UpdateJournalEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateJournalEntry(dc: DataConnect, vars: UpdateJournalEntryVariables): MutationPromise<UpdateJournalEntryData, UpdateJournalEntryVariables>;

interface UpdateJournalEntryRef {
  ...
  (dc: DataConnect, vars: UpdateJournalEntryVariables): MutationRef<UpdateJournalEntryData, UpdateJournalEntryVariables>;
}
export const updateJournalEntryRef: UpdateJournalEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateJournalEntryRef:
```typescript
const name = updateJournalEntryRef.operationName;
console.log(name);
```

### Variables
The `UpdateJournalEntry` mutation requires an argument of type `UpdateJournalEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateJournalEntryVariables {
  id: UUIDString;
  mood?: number | null;
}
```
### Return Type
Recall that executing the `UpdateJournalEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateJournalEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateJournalEntryData {
  journalEntry_update?: JournalEntry_Key | null;
}
```
### Using `UpdateJournalEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateJournalEntry, UpdateJournalEntryVariables } from '@dataconnect/generated';

// The `UpdateJournalEntry` mutation requires an argument of type `UpdateJournalEntryVariables`:
const updateJournalEntryVars: UpdateJournalEntryVariables = {
  id: ..., 
  mood: ..., // optional
};

// Call the `updateJournalEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateJournalEntry(updateJournalEntryVars);
// Variables can be defined inline as well.
const { data } = await updateJournalEntry({ id: ..., mood: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateJournalEntry(dataConnect, updateJournalEntryVars);

console.log(data.journalEntry_update);

// Or, you can use the `Promise` API.
updateJournalEntry(updateJournalEntryVars).then((response) => {
  const data = response.data;
  console.log(data.journalEntry_update);
});
```

### Using `UpdateJournalEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateJournalEntryRef, UpdateJournalEntryVariables } from '@dataconnect/generated';

// The `UpdateJournalEntry` mutation requires an argument of type `UpdateJournalEntryVariables`:
const updateJournalEntryVars: UpdateJournalEntryVariables = {
  id: ..., 
  mood: ..., // optional
};

// Call the `updateJournalEntryRef()` function to get a reference to the mutation.
const ref = updateJournalEntryRef(updateJournalEntryVars);
// Variables can be defined inline as well.
const ref = updateJournalEntryRef({ id: ..., mood: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateJournalEntryRef(dataConnect, updateJournalEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.journalEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.journalEntry_update);
});
```

## DeleteJournalEntry
You can execute the `DeleteJournalEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteJournalEntry(vars: DeleteJournalEntryVariables): MutationPromise<DeleteJournalEntryData, DeleteJournalEntryVariables>;

interface DeleteJournalEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteJournalEntryVariables): MutationRef<DeleteJournalEntryData, DeleteJournalEntryVariables>;
}
export const deleteJournalEntryRef: DeleteJournalEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteJournalEntry(dc: DataConnect, vars: DeleteJournalEntryVariables): MutationPromise<DeleteJournalEntryData, DeleteJournalEntryVariables>;

interface DeleteJournalEntryRef {
  ...
  (dc: DataConnect, vars: DeleteJournalEntryVariables): MutationRef<DeleteJournalEntryData, DeleteJournalEntryVariables>;
}
export const deleteJournalEntryRef: DeleteJournalEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteJournalEntryRef:
```typescript
const name = deleteJournalEntryRef.operationName;
console.log(name);
```

### Variables
The `DeleteJournalEntry` mutation requires an argument of type `DeleteJournalEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteJournalEntryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteJournalEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteJournalEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteJournalEntryData {
  journalEntry_delete?: JournalEntry_Key | null;
}
```
### Using `DeleteJournalEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteJournalEntry, DeleteJournalEntryVariables } from '@dataconnect/generated';

// The `DeleteJournalEntry` mutation requires an argument of type `DeleteJournalEntryVariables`:
const deleteJournalEntryVars: DeleteJournalEntryVariables = {
  id: ..., 
};

// Call the `deleteJournalEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteJournalEntry(deleteJournalEntryVars);
// Variables can be defined inline as well.
const { data } = await deleteJournalEntry({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteJournalEntry(dataConnect, deleteJournalEntryVars);

console.log(data.journalEntry_delete);

// Or, you can use the `Promise` API.
deleteJournalEntry(deleteJournalEntryVars).then((response) => {
  const data = response.data;
  console.log(data.journalEntry_delete);
});
```

### Using `DeleteJournalEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteJournalEntryRef, DeleteJournalEntryVariables } from '@dataconnect/generated';

// The `DeleteJournalEntry` mutation requires an argument of type `DeleteJournalEntryVariables`:
const deleteJournalEntryVars: DeleteJournalEntryVariables = {
  id: ..., 
};

// Call the `deleteJournalEntryRef()` function to get a reference to the mutation.
const ref = deleteJournalEntryRef(deleteJournalEntryVars);
// Variables can be defined inline as well.
const ref = deleteJournalEntryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteJournalEntryRef(dataConnect, deleteJournalEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.journalEntry_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.journalEntry_delete);
});
```

## CreateProfessionalProfile
You can execute the `CreateProfessionalProfile` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProfessionalProfile(vars: CreateProfessionalProfileVariables): MutationPromise<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;

interface CreateProfessionalProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProfessionalProfileVariables): MutationRef<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;
}
export const createProfessionalProfileRef: CreateProfessionalProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProfessionalProfile(dc: DataConnect, vars: CreateProfessionalProfileVariables): MutationPromise<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;

interface CreateProfessionalProfileRef {
  ...
  (dc: DataConnect, vars: CreateProfessionalProfileVariables): MutationRef<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;
}
export const createProfessionalProfileRef: CreateProfessionalProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProfessionalProfileRef:
```typescript
const name = createProfessionalProfileRef.operationName;
console.log(name);
```

### Variables
The `CreateProfessionalProfile` mutation requires an argument of type `CreateProfessionalProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProfessionalProfileVariables {
  license: string;
  rate: number;
}
```
### Return Type
Recall that executing the `CreateProfessionalProfile` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProfessionalProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProfessionalProfileData {
  professionalProfile_insert: ProfessionalProfile_Key;
}
```
### Using `CreateProfessionalProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProfessionalProfile, CreateProfessionalProfileVariables } from '@dataconnect/generated';

// The `CreateProfessionalProfile` mutation requires an argument of type `CreateProfessionalProfileVariables`:
const createProfessionalProfileVars: CreateProfessionalProfileVariables = {
  license: ..., 
  rate: ..., 
};

// Call the `createProfessionalProfile()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProfessionalProfile(createProfessionalProfileVars);
// Variables can be defined inline as well.
const { data } = await createProfessionalProfile({ license: ..., rate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProfessionalProfile(dataConnect, createProfessionalProfileVars);

console.log(data.professionalProfile_insert);

// Or, you can use the `Promise` API.
createProfessionalProfile(createProfessionalProfileVars).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile_insert);
});
```

### Using `CreateProfessionalProfile`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProfessionalProfileRef, CreateProfessionalProfileVariables } from '@dataconnect/generated';

// The `CreateProfessionalProfile` mutation requires an argument of type `CreateProfessionalProfileVariables`:
const createProfessionalProfileVars: CreateProfessionalProfileVariables = {
  license: ..., 
  rate: ..., 
};

// Call the `createProfessionalProfileRef()` function to get a reference to the mutation.
const ref = createProfessionalProfileRef(createProfessionalProfileVars);
// Variables can be defined inline as well.
const ref = createProfessionalProfileRef({ license: ..., rate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProfessionalProfileRef(dataConnect, createProfessionalProfileVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.professionalProfile_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile_insert);
});
```

## UpdateProfessionalProfile
You can execute the `UpdateProfessionalProfile` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProfessionalProfile(vars: UpdateProfessionalProfileVariables): MutationPromise<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;

interface UpdateProfessionalProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProfessionalProfileVariables): MutationRef<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;
}
export const updateProfessionalProfileRef: UpdateProfessionalProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProfessionalProfile(dc: DataConnect, vars: UpdateProfessionalProfileVariables): MutationPromise<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;

interface UpdateProfessionalProfileRef {
  ...
  (dc: DataConnect, vars: UpdateProfessionalProfileVariables): MutationRef<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;
}
export const updateProfessionalProfileRef: UpdateProfessionalProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProfessionalProfileRef:
```typescript
const name = updateProfessionalProfileRef.operationName;
console.log(name);
```

### Variables
The `UpdateProfessionalProfile` mutation requires an argument of type `UpdateProfessionalProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateProfessionalProfileVariables {
  id: UUIDString;
  rate?: number | null;
}
```
### Return Type
Recall that executing the `UpdateProfessionalProfile` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProfessionalProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProfessionalProfileData {
  professionalProfile_update?: ProfessionalProfile_Key | null;
}
```
### Using `UpdateProfessionalProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProfessionalProfile, UpdateProfessionalProfileVariables } from '@dataconnect/generated';

// The `UpdateProfessionalProfile` mutation requires an argument of type `UpdateProfessionalProfileVariables`:
const updateProfessionalProfileVars: UpdateProfessionalProfileVariables = {
  id: ..., 
  rate: ..., // optional
};

// Call the `updateProfessionalProfile()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProfessionalProfile(updateProfessionalProfileVars);
// Variables can be defined inline as well.
const { data } = await updateProfessionalProfile({ id: ..., rate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProfessionalProfile(dataConnect, updateProfessionalProfileVars);

console.log(data.professionalProfile_update);

// Or, you can use the `Promise` API.
updateProfessionalProfile(updateProfessionalProfileVars).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile_update);
});
```

### Using `UpdateProfessionalProfile`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProfessionalProfileRef, UpdateProfessionalProfileVariables } from '@dataconnect/generated';

// The `UpdateProfessionalProfile` mutation requires an argument of type `UpdateProfessionalProfileVariables`:
const updateProfessionalProfileVars: UpdateProfessionalProfileVariables = {
  id: ..., 
  rate: ..., // optional
};

// Call the `updateProfessionalProfileRef()` function to get a reference to the mutation.
const ref = updateProfessionalProfileRef(updateProfessionalProfileVars);
// Variables can be defined inline as well.
const ref = updateProfessionalProfileRef({ id: ..., rate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProfessionalProfileRef(dataConnect, updateProfessionalProfileVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.professionalProfile_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile_update);
});
```

## DeleteProfessionalProfile
You can execute the `DeleteProfessionalProfile` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProfessionalProfile(vars: DeleteProfessionalProfileVariables): MutationPromise<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;

interface DeleteProfessionalProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProfessionalProfileVariables): MutationRef<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;
}
export const deleteProfessionalProfileRef: DeleteProfessionalProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProfessionalProfile(dc: DataConnect, vars: DeleteProfessionalProfileVariables): MutationPromise<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;

interface DeleteProfessionalProfileRef {
  ...
  (dc: DataConnect, vars: DeleteProfessionalProfileVariables): MutationRef<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;
}
export const deleteProfessionalProfileRef: DeleteProfessionalProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProfessionalProfileRef:
```typescript
const name = deleteProfessionalProfileRef.operationName;
console.log(name);
```

### Variables
The `DeleteProfessionalProfile` mutation requires an argument of type `DeleteProfessionalProfileVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProfessionalProfileVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProfessionalProfile` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProfessionalProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProfessionalProfileData {
  professionalProfile_delete?: ProfessionalProfile_Key | null;
}
```
### Using `DeleteProfessionalProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProfessionalProfile, DeleteProfessionalProfileVariables } from '@dataconnect/generated';

// The `DeleteProfessionalProfile` mutation requires an argument of type `DeleteProfessionalProfileVariables`:
const deleteProfessionalProfileVars: DeleteProfessionalProfileVariables = {
  id: ..., 
};

// Call the `deleteProfessionalProfile()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProfessionalProfile(deleteProfessionalProfileVars);
// Variables can be defined inline as well.
const { data } = await deleteProfessionalProfile({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProfessionalProfile(dataConnect, deleteProfessionalProfileVars);

console.log(data.professionalProfile_delete);

// Or, you can use the `Promise` API.
deleteProfessionalProfile(deleteProfessionalProfileVars).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile_delete);
});
```

### Using `DeleteProfessionalProfile`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProfessionalProfileRef, DeleteProfessionalProfileVariables } from '@dataconnect/generated';

// The `DeleteProfessionalProfile` mutation requires an argument of type `DeleteProfessionalProfileVariables`:
const deleteProfessionalProfileVars: DeleteProfessionalProfileVariables = {
  id: ..., 
};

// Call the `deleteProfessionalProfileRef()` function to get a reference to the mutation.
const ref = deleteProfessionalProfileRef(deleteProfessionalProfileVars);
// Variables can be defined inline as well.
const ref = deleteProfessionalProfileRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProfessionalProfileRef(dataConnect, deleteProfessionalProfileVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.professionalProfile_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.professionalProfile_delete);
});
```

## CreateAppointment
You can execute the `CreateAppointment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAppointment(vars: CreateAppointmentVariables): MutationPromise<CreateAppointmentData, CreateAppointmentVariables>;

interface CreateAppointmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAppointmentVariables): MutationRef<CreateAppointmentData, CreateAppointmentVariables>;
}
export const createAppointmentRef: CreateAppointmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAppointment(dc: DataConnect, vars: CreateAppointmentVariables): MutationPromise<CreateAppointmentData, CreateAppointmentVariables>;

interface CreateAppointmentRef {
  ...
  (dc: DataConnect, vars: CreateAppointmentVariables): MutationRef<CreateAppointmentData, CreateAppointmentVariables>;
}
export const createAppointmentRef: CreateAppointmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAppointmentRef:
```typescript
const name = createAppointmentRef.operationName;
console.log(name);
```

### Variables
The `CreateAppointment` mutation requires an argument of type `CreateAppointmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAppointmentVariables {
  proId: UUIDString;
  dateTime: TimestampString;
}
```
### Return Type
Recall that executing the `CreateAppointment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAppointmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAppointmentData {
  appointment_insert: Appointment_Key;
}
```
### Using `CreateAppointment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAppointment, CreateAppointmentVariables } from '@dataconnect/generated';

// The `CreateAppointment` mutation requires an argument of type `CreateAppointmentVariables`:
const createAppointmentVars: CreateAppointmentVariables = {
  proId: ..., 
  dateTime: ..., 
};

// Call the `createAppointment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAppointment(createAppointmentVars);
// Variables can be defined inline as well.
const { data } = await createAppointment({ proId: ..., dateTime: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAppointment(dataConnect, createAppointmentVars);

console.log(data.appointment_insert);

// Or, you can use the `Promise` API.
createAppointment(createAppointmentVars).then((response) => {
  const data = response.data;
  console.log(data.appointment_insert);
});
```

### Using `CreateAppointment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAppointmentRef, CreateAppointmentVariables } from '@dataconnect/generated';

// The `CreateAppointment` mutation requires an argument of type `CreateAppointmentVariables`:
const createAppointmentVars: CreateAppointmentVariables = {
  proId: ..., 
  dateTime: ..., 
};

// Call the `createAppointmentRef()` function to get a reference to the mutation.
const ref = createAppointmentRef(createAppointmentVars);
// Variables can be defined inline as well.
const ref = createAppointmentRef({ proId: ..., dateTime: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAppointmentRef(dataConnect, createAppointmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.appointment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.appointment_insert);
});
```

## UpdateAppointmentStatus
You can execute the `UpdateAppointmentStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateAppointmentStatus(vars: UpdateAppointmentStatusVariables): MutationPromise<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;

interface UpdateAppointmentStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAppointmentStatusVariables): MutationRef<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;
}
export const updateAppointmentStatusRef: UpdateAppointmentStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAppointmentStatus(dc: DataConnect, vars: UpdateAppointmentStatusVariables): MutationPromise<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;

interface UpdateAppointmentStatusRef {
  ...
  (dc: DataConnect, vars: UpdateAppointmentStatusVariables): MutationRef<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;
}
export const updateAppointmentStatusRef: UpdateAppointmentStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAppointmentStatusRef:
```typescript
const name = updateAppointmentStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateAppointmentStatus` mutation requires an argument of type `UpdateAppointmentStatusVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAppointmentStatusVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateAppointmentStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAppointmentStatusData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAppointmentStatusData {
  appointment_update?: Appointment_Key | null;
}
```
### Using `UpdateAppointmentStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAppointmentStatus, UpdateAppointmentStatusVariables } from '@dataconnect/generated';

// The `UpdateAppointmentStatus` mutation requires an argument of type `UpdateAppointmentStatusVariables`:
const updateAppointmentStatusVars: UpdateAppointmentStatusVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateAppointmentStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAppointmentStatus(updateAppointmentStatusVars);
// Variables can be defined inline as well.
const { data } = await updateAppointmentStatus({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAppointmentStatus(dataConnect, updateAppointmentStatusVars);

console.log(data.appointment_update);

// Or, you can use the `Promise` API.
updateAppointmentStatus(updateAppointmentStatusVars).then((response) => {
  const data = response.data;
  console.log(data.appointment_update);
});
```

### Using `UpdateAppointmentStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAppointmentStatusRef, UpdateAppointmentStatusVariables } from '@dataconnect/generated';

// The `UpdateAppointmentStatus` mutation requires an argument of type `UpdateAppointmentStatusVariables`:
const updateAppointmentStatusVars: UpdateAppointmentStatusVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateAppointmentStatusRef()` function to get a reference to the mutation.
const ref = updateAppointmentStatusRef(updateAppointmentStatusVars);
// Variables can be defined inline as well.
const ref = updateAppointmentStatusRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAppointmentStatusRef(dataConnect, updateAppointmentStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.appointment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.appointment_update);
});
```

## DeleteAppointment
You can execute the `DeleteAppointment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteAppointment(vars: DeleteAppointmentVariables): MutationPromise<DeleteAppointmentData, DeleteAppointmentVariables>;

interface DeleteAppointmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAppointmentVariables): MutationRef<DeleteAppointmentData, DeleteAppointmentVariables>;
}
export const deleteAppointmentRef: DeleteAppointmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAppointment(dc: DataConnect, vars: DeleteAppointmentVariables): MutationPromise<DeleteAppointmentData, DeleteAppointmentVariables>;

interface DeleteAppointmentRef {
  ...
  (dc: DataConnect, vars: DeleteAppointmentVariables): MutationRef<DeleteAppointmentData, DeleteAppointmentVariables>;
}
export const deleteAppointmentRef: DeleteAppointmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAppointmentRef:
```typescript
const name = deleteAppointmentRef.operationName;
console.log(name);
```

### Variables
The `DeleteAppointment` mutation requires an argument of type `DeleteAppointmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAppointmentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAppointment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAppointmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAppointmentData {
  appointment_delete?: Appointment_Key | null;
}
```
### Using `DeleteAppointment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAppointment, DeleteAppointmentVariables } from '@dataconnect/generated';

// The `DeleteAppointment` mutation requires an argument of type `DeleteAppointmentVariables`:
const deleteAppointmentVars: DeleteAppointmentVariables = {
  id: ..., 
};

// Call the `deleteAppointment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAppointment(deleteAppointmentVars);
// Variables can be defined inline as well.
const { data } = await deleteAppointment({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAppointment(dataConnect, deleteAppointmentVars);

console.log(data.appointment_delete);

// Or, you can use the `Promise` API.
deleteAppointment(deleteAppointmentVars).then((response) => {
  const data = response.data;
  console.log(data.appointment_delete);
});
```

### Using `DeleteAppointment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAppointmentRef, DeleteAppointmentVariables } from '@dataconnect/generated';

// The `DeleteAppointment` mutation requires an argument of type `DeleteAppointmentVariables`:
const deleteAppointmentVars: DeleteAppointmentVariables = {
  id: ..., 
};

// Call the `deleteAppointmentRef()` function to get a reference to the mutation.
const ref = deleteAppointmentRef(deleteAppointmentVars);
// Variables can be defined inline as well.
const ref = deleteAppointmentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAppointmentRef(dataConnect, deleteAppointmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.appointment_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.appointment_delete);
});
```

## CreateSessionNote
You can execute the `CreateSessionNote` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createSessionNote(vars: CreateSessionNoteVariables): MutationPromise<CreateSessionNoteData, CreateSessionNoteVariables>;

interface CreateSessionNoteRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSessionNoteVariables): MutationRef<CreateSessionNoteData, CreateSessionNoteVariables>;
}
export const createSessionNoteRef: CreateSessionNoteRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSessionNote(dc: DataConnect, vars: CreateSessionNoteVariables): MutationPromise<CreateSessionNoteData, CreateSessionNoteVariables>;

interface CreateSessionNoteRef {
  ...
  (dc: DataConnect, vars: CreateSessionNoteVariables): MutationRef<CreateSessionNoteData, CreateSessionNoteVariables>;
}
export const createSessionNoteRef: CreateSessionNoteRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSessionNoteRef:
```typescript
const name = createSessionNoteRef.operationName;
console.log(name);
```

### Variables
The `CreateSessionNote` mutation requires an argument of type `CreateSessionNoteVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateSessionNoteVariables {
  aptId: UUIDString;
  proId: UUIDString;
  content: string;
}
```
### Return Type
Recall that executing the `CreateSessionNote` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSessionNoteData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSessionNoteData {
  sessionNote_insert: SessionNote_Key;
}
```
### Using `CreateSessionNote`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSessionNote, CreateSessionNoteVariables } from '@dataconnect/generated';

// The `CreateSessionNote` mutation requires an argument of type `CreateSessionNoteVariables`:
const createSessionNoteVars: CreateSessionNoteVariables = {
  aptId: ..., 
  proId: ..., 
  content: ..., 
};

// Call the `createSessionNote()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSessionNote(createSessionNoteVars);
// Variables can be defined inline as well.
const { data } = await createSessionNote({ aptId: ..., proId: ..., content: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSessionNote(dataConnect, createSessionNoteVars);

console.log(data.sessionNote_insert);

// Or, you can use the `Promise` API.
createSessionNote(createSessionNoteVars).then((response) => {
  const data = response.data;
  console.log(data.sessionNote_insert);
});
```

### Using `CreateSessionNote`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSessionNoteRef, CreateSessionNoteVariables } from '@dataconnect/generated';

// The `CreateSessionNote` mutation requires an argument of type `CreateSessionNoteVariables`:
const createSessionNoteVars: CreateSessionNoteVariables = {
  aptId: ..., 
  proId: ..., 
  content: ..., 
};

// Call the `createSessionNoteRef()` function to get a reference to the mutation.
const ref = createSessionNoteRef(createSessionNoteVars);
// Variables can be defined inline as well.
const ref = createSessionNoteRef({ aptId: ..., proId: ..., content: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSessionNoteRef(dataConnect, createSessionNoteVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.sessionNote_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.sessionNote_insert);
});
```

## UpdateSessionNote
You can execute the `UpdateSessionNote` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateSessionNote(vars: UpdateSessionNoteVariables): MutationPromise<UpdateSessionNoteData, UpdateSessionNoteVariables>;

interface UpdateSessionNoteRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSessionNoteVariables): MutationRef<UpdateSessionNoteData, UpdateSessionNoteVariables>;
}
export const updateSessionNoteRef: UpdateSessionNoteRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSessionNote(dc: DataConnect, vars: UpdateSessionNoteVariables): MutationPromise<UpdateSessionNoteData, UpdateSessionNoteVariables>;

interface UpdateSessionNoteRef {
  ...
  (dc: DataConnect, vars: UpdateSessionNoteVariables): MutationRef<UpdateSessionNoteData, UpdateSessionNoteVariables>;
}
export const updateSessionNoteRef: UpdateSessionNoteRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSessionNoteRef:
```typescript
const name = updateSessionNoteRef.operationName;
console.log(name);
```

### Variables
The `UpdateSessionNote` mutation requires an argument of type `UpdateSessionNoteVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateSessionNoteVariables {
  id: UUIDString;
  content: string;
}
```
### Return Type
Recall that executing the `UpdateSessionNote` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSessionNoteData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSessionNoteData {
  sessionNote_update?: SessionNote_Key | null;
}
```
### Using `UpdateSessionNote`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSessionNote, UpdateSessionNoteVariables } from '@dataconnect/generated';

// The `UpdateSessionNote` mutation requires an argument of type `UpdateSessionNoteVariables`:
const updateSessionNoteVars: UpdateSessionNoteVariables = {
  id: ..., 
  content: ..., 
};

// Call the `updateSessionNote()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSessionNote(updateSessionNoteVars);
// Variables can be defined inline as well.
const { data } = await updateSessionNote({ id: ..., content: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSessionNote(dataConnect, updateSessionNoteVars);

console.log(data.sessionNote_update);

// Or, you can use the `Promise` API.
updateSessionNote(updateSessionNoteVars).then((response) => {
  const data = response.data;
  console.log(data.sessionNote_update);
});
```

### Using `UpdateSessionNote`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSessionNoteRef, UpdateSessionNoteVariables } from '@dataconnect/generated';

// The `UpdateSessionNote` mutation requires an argument of type `UpdateSessionNoteVariables`:
const updateSessionNoteVars: UpdateSessionNoteVariables = {
  id: ..., 
  content: ..., 
};

// Call the `updateSessionNoteRef()` function to get a reference to the mutation.
const ref = updateSessionNoteRef(updateSessionNoteVars);
// Variables can be defined inline as well.
const ref = updateSessionNoteRef({ id: ..., content: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSessionNoteRef(dataConnect, updateSessionNoteVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.sessionNote_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.sessionNote_update);
});
```

## DeleteSessionNote
You can execute the `DeleteSessionNote` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteSessionNote(vars: DeleteSessionNoteVariables): MutationPromise<DeleteSessionNoteData, DeleteSessionNoteVariables>;

interface DeleteSessionNoteRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSessionNoteVariables): MutationRef<DeleteSessionNoteData, DeleteSessionNoteVariables>;
}
export const deleteSessionNoteRef: DeleteSessionNoteRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteSessionNote(dc: DataConnect, vars: DeleteSessionNoteVariables): MutationPromise<DeleteSessionNoteData, DeleteSessionNoteVariables>;

interface DeleteSessionNoteRef {
  ...
  (dc: DataConnect, vars: DeleteSessionNoteVariables): MutationRef<DeleteSessionNoteData, DeleteSessionNoteVariables>;
}
export const deleteSessionNoteRef: DeleteSessionNoteRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteSessionNoteRef:
```typescript
const name = deleteSessionNoteRef.operationName;
console.log(name);
```

### Variables
The `DeleteSessionNote` mutation requires an argument of type `DeleteSessionNoteVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteSessionNoteVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteSessionNote` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteSessionNoteData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteSessionNoteData {
  sessionNote_delete?: SessionNote_Key | null;
}
```
### Using `DeleteSessionNote`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteSessionNote, DeleteSessionNoteVariables } from '@dataconnect/generated';

// The `DeleteSessionNote` mutation requires an argument of type `DeleteSessionNoteVariables`:
const deleteSessionNoteVars: DeleteSessionNoteVariables = {
  id: ..., 
};

// Call the `deleteSessionNote()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteSessionNote(deleteSessionNoteVars);
// Variables can be defined inline as well.
const { data } = await deleteSessionNote({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteSessionNote(dataConnect, deleteSessionNoteVars);

console.log(data.sessionNote_delete);

// Or, you can use the `Promise` API.
deleteSessionNote(deleteSessionNoteVars).then((response) => {
  const data = response.data;
  console.log(data.sessionNote_delete);
});
```

### Using `DeleteSessionNote`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteSessionNoteRef, DeleteSessionNoteVariables } from '@dataconnect/generated';

// The `DeleteSessionNote` mutation requires an argument of type `DeleteSessionNoteVariables`:
const deleteSessionNoteVars: DeleteSessionNoteVariables = {
  id: ..., 
};

// Call the `deleteSessionNoteRef()` function to get a reference to the mutation.
const ref = deleteSessionNoteRef(deleteSessionNoteVars);
// Variables can be defined inline as well.
const ref = deleteSessionNoteRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteSessionNoteRef(dataConnect, deleteSessionNoteVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.sessionNote_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.sessionNote_delete);
});
```

## CreateResource
You can execute the `CreateResource` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createResource(vars: CreateResourceVariables): MutationPromise<CreateResourceData, CreateResourceVariables>;

interface CreateResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateResourceVariables): MutationRef<CreateResourceData, CreateResourceVariables>;
}
export const createResourceRef: CreateResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createResource(dc: DataConnect, vars: CreateResourceVariables): MutationPromise<CreateResourceData, CreateResourceVariables>;

interface CreateResourceRef {
  ...
  (dc: DataConnect, vars: CreateResourceVariables): MutationRef<CreateResourceData, CreateResourceVariables>;
}
export const createResourceRef: CreateResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createResourceRef:
```typescript
const name = createResourceRef.operationName;
console.log(name);
```

### Variables
The `CreateResource` mutation requires an argument of type `CreateResourceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateResourceVariables {
  title: string;
  url: string;
  type: string;
}
```
### Return Type
Recall that executing the `CreateResource` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateResourceData {
  resource_insert: Resource_Key;
}
```
### Using `CreateResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createResource, CreateResourceVariables } from '@dataconnect/generated';

// The `CreateResource` mutation requires an argument of type `CreateResourceVariables`:
const createResourceVars: CreateResourceVariables = {
  title: ..., 
  url: ..., 
  type: ..., 
};

// Call the `createResource()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createResource(createResourceVars);
// Variables can be defined inline as well.
const { data } = await createResource({ title: ..., url: ..., type: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createResource(dataConnect, createResourceVars);

console.log(data.resource_insert);

// Or, you can use the `Promise` API.
createResource(createResourceVars).then((response) => {
  const data = response.data;
  console.log(data.resource_insert);
});
```

### Using `CreateResource`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createResourceRef, CreateResourceVariables } from '@dataconnect/generated';

// The `CreateResource` mutation requires an argument of type `CreateResourceVariables`:
const createResourceVars: CreateResourceVariables = {
  title: ..., 
  url: ..., 
  type: ..., 
};

// Call the `createResourceRef()` function to get a reference to the mutation.
const ref = createResourceRef(createResourceVars);
// Variables can be defined inline as well.
const ref = createResourceRef({ title: ..., url: ..., type: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createResourceRef(dataConnect, createResourceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.resource_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.resource_insert);
});
```

## UpdateResource
You can execute the `UpdateResource` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateResource(vars: UpdateResourceVariables): MutationPromise<UpdateResourceData, UpdateResourceVariables>;

interface UpdateResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateResourceVariables): MutationRef<UpdateResourceData, UpdateResourceVariables>;
}
export const updateResourceRef: UpdateResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateResource(dc: DataConnect, vars: UpdateResourceVariables): MutationPromise<UpdateResourceData, UpdateResourceVariables>;

interface UpdateResourceRef {
  ...
  (dc: DataConnect, vars: UpdateResourceVariables): MutationRef<UpdateResourceData, UpdateResourceVariables>;
}
export const updateResourceRef: UpdateResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateResourceRef:
```typescript
const name = updateResourceRef.operationName;
console.log(name);
```

### Variables
The `UpdateResource` mutation requires an argument of type `UpdateResourceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateResourceVariables {
  id: UUIDString;
  difficulty?: string | null;
}
```
### Return Type
Recall that executing the `UpdateResource` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateResourceData {
  resource_update?: Resource_Key | null;
}
```
### Using `UpdateResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateResource, UpdateResourceVariables } from '@dataconnect/generated';

// The `UpdateResource` mutation requires an argument of type `UpdateResourceVariables`:
const updateResourceVars: UpdateResourceVariables = {
  id: ..., 
  difficulty: ..., // optional
};

// Call the `updateResource()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateResource(updateResourceVars);
// Variables can be defined inline as well.
const { data } = await updateResource({ id: ..., difficulty: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateResource(dataConnect, updateResourceVars);

console.log(data.resource_update);

// Or, you can use the `Promise` API.
updateResource(updateResourceVars).then((response) => {
  const data = response.data;
  console.log(data.resource_update);
});
```

### Using `UpdateResource`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateResourceRef, UpdateResourceVariables } from '@dataconnect/generated';

// The `UpdateResource` mutation requires an argument of type `UpdateResourceVariables`:
const updateResourceVars: UpdateResourceVariables = {
  id: ..., 
  difficulty: ..., // optional
};

// Call the `updateResourceRef()` function to get a reference to the mutation.
const ref = updateResourceRef(updateResourceVars);
// Variables can be defined inline as well.
const ref = updateResourceRef({ id: ..., difficulty: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateResourceRef(dataConnect, updateResourceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.resource_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.resource_update);
});
```

## DeleteResource
You can execute the `DeleteResource` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteResource(vars: DeleteResourceVariables): MutationPromise<DeleteResourceData, DeleteResourceVariables>;

interface DeleteResourceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteResourceVariables): MutationRef<DeleteResourceData, DeleteResourceVariables>;
}
export const deleteResourceRef: DeleteResourceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteResource(dc: DataConnect, vars: DeleteResourceVariables): MutationPromise<DeleteResourceData, DeleteResourceVariables>;

interface DeleteResourceRef {
  ...
  (dc: DataConnect, vars: DeleteResourceVariables): MutationRef<DeleteResourceData, DeleteResourceVariables>;
}
export const deleteResourceRef: DeleteResourceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteResourceRef:
```typescript
const name = deleteResourceRef.operationName;
console.log(name);
```

### Variables
The `DeleteResource` mutation requires an argument of type `DeleteResourceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteResourceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteResource` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteResourceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteResourceData {
  resource_delete?: Resource_Key | null;
}
```
### Using `DeleteResource`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteResource, DeleteResourceVariables } from '@dataconnect/generated';

// The `DeleteResource` mutation requires an argument of type `DeleteResourceVariables`:
const deleteResourceVars: DeleteResourceVariables = {
  id: ..., 
};

// Call the `deleteResource()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteResource(deleteResourceVars);
// Variables can be defined inline as well.
const { data } = await deleteResource({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteResource(dataConnect, deleteResourceVars);

console.log(data.resource_delete);

// Or, you can use the `Promise` API.
deleteResource(deleteResourceVars).then((response) => {
  const data = response.data;
  console.log(data.resource_delete);
});
```

### Using `DeleteResource`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteResourceRef, DeleteResourceVariables } from '@dataconnect/generated';

// The `DeleteResource` mutation requires an argument of type `DeleteResourceVariables`:
const deleteResourceVars: DeleteResourceVariables = {
  id: ..., 
};

// Call the `deleteResourceRef()` function to get a reference to the mutation.
const ref = deleteResourceRef(deleteResourceVars);
// Variables can be defined inline as well.
const ref = deleteResourceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteResourceRef(dataConnect, deleteResourceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.resource_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.resource_delete);
});
```

