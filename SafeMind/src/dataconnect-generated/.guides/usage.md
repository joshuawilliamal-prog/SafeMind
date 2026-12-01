# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, updateUser, deleteUser, getCurrentUser, listUsers, createJournalEntry, updateJournalEntry, deleteJournalEntry, getJournalEntry, listMyJournalEntries } from '@dataconnect/generated';


// Operation CreateUser: 
const { data } = await CreateUser(dataConnect);

// Operation UpdateUser:  For variables, look at type UpdateUserVars in ../index.d.ts
const { data } = await UpdateUser(dataConnect, updateUserVars);

// Operation DeleteUser: 
const { data } = await DeleteUser(dataConnect);

// Operation GetCurrentUser: 
const { data } = await GetCurrentUser(dataConnect);

// Operation ListUsers: 
const { data } = await ListUsers(dataConnect);

// Operation CreateJournalEntry:  For variables, look at type CreateJournalEntryVars in ../index.d.ts
const { data } = await CreateJournalEntry(dataConnect, createJournalEntryVars);

// Operation UpdateJournalEntry:  For variables, look at type UpdateJournalEntryVars in ../index.d.ts
const { data } = await UpdateJournalEntry(dataConnect, updateJournalEntryVars);

// Operation DeleteJournalEntry:  For variables, look at type DeleteJournalEntryVars in ../index.d.ts
const { data } = await DeleteJournalEntry(dataConnect, deleteJournalEntryVars);

// Operation GetJournalEntry:  For variables, look at type GetJournalEntryVars in ../index.d.ts
const { data } = await GetJournalEntry(dataConnect, getJournalEntryVars);

// Operation ListMyJournalEntries: 
const { data } = await ListMyJournalEntries(dataConnect);


```