import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Appointment_Key {
  id: UUIDString;
  __typename?: 'Appointment_Key';
}

export interface CreateAppointmentData {
  appointment_insert: Appointment_Key;
}

export interface CreateAppointmentVariables {
  proId: UUIDString;
  dateTime: TimestampString;
}

export interface CreateJournalEntryData {
  journalEntry_insert: JournalEntry_Key;
}

export interface CreateJournalEntryVariables {
  mood: number;
  content: string;
}

export interface CreateProfessionalProfileData {
  professionalProfile_insert: ProfessionalProfile_Key;
}

export interface CreateProfessionalProfileVariables {
  license: string;
  rate: number;
}

export interface CreateResourceData {
  resource_insert: Resource_Key;
}

export interface CreateResourceVariables {
  title: string;
  url: string;
  type: string;
}

export interface CreateSessionNoteData {
  sessionNote_insert: SessionNote_Key;
}

export interface CreateSessionNoteVariables {
  aptId: UUIDString;
  proId: UUIDString;
  content: string;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteAppointmentData {
  appointment_delete?: Appointment_Key | null;
}

export interface DeleteAppointmentVariables {
  id: UUIDString;
}

export interface DeleteJournalEntryData {
  journalEntry_delete?: JournalEntry_Key | null;
}

export interface DeleteJournalEntryVariables {
  id: UUIDString;
}

export interface DeleteProfessionalProfileData {
  professionalProfile_delete?: ProfessionalProfile_Key | null;
}

export interface DeleteProfessionalProfileVariables {
  id: UUIDString;
}

export interface DeleteResourceData {
  resource_delete?: Resource_Key | null;
}

export interface DeleteResourceVariables {
  id: UUIDString;
}

export interface DeleteSessionNoteData {
  sessionNote_delete?: SessionNote_Key | null;
}

export interface DeleteSessionNoteVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface GetAppointmentData {
  appointment?: {
    dateTime: TimestampString;
    status: string;
  };
}

export interface GetAppointmentVariables {
  id: UUIDString;
}

export interface GetCurrentUserData {
  user?: {
    name: string;
    email: string;
    bio?: string | null;
  };
}

export interface GetJournalEntryData {
  journalEntry?: {
    content: string;
    moodScore: number;
  };
}

export interface GetJournalEntryVariables {
  id: UUIDString;
}

export interface GetProfessionalProfileData {
  professionalProfile?: {
    hourlyRate: number;
    rating?: number | null;
  };
}

export interface GetProfessionalProfileVariables {
  id: UUIDString;
}

export interface GetResourceData {
  resource?: {
    title: string;
    contentUrl: string;
  };
}

export interface GetResourceVariables {
  id: UUIDString;
}

export interface GetSessionNoteData {
  sessionNote?: {
    content: string;
  };
}

export interface GetSessionNoteVariables {
  id: UUIDString;
}

export interface JournalEntry_Key {
  id: UUIDString;
  __typename?: 'JournalEntry_Key';
}

export interface ListMyAppointmentsData {
  appointments: ({
    dateTime: TimestampString;
    status: string;
  })[];
}

export interface ListMyJournalEntriesData {
  journalEntries: ({
    content: string;
    createdAt?: TimestampString | null;
  })[];
}

export interface ListProfessionalProfilesData {
  professionalProfiles: ({
    user: {
      name: string;
    };
    hourlyRate: number;
  })[];
}

export interface ListResourcesData {
  resources: ({
    title: string;
    category?: string | null;
  })[];
}

export interface ListSessionNotesData {
  sessionNotes: ({
    content: string;
    createdAt?: TimestampString | null;
  })[];
}

export interface ListUsersData {
  users: ({
    name: string;
    specialty?: string | null;
  })[];
}

export interface ProfessionalProfile_Key {
  id: UUIDString;
  __typename?: 'ProfessionalProfile_Key';
}

export interface Resource_Key {
  id: UUIDString;
  __typename?: 'Resource_Key';
}

export interface SessionNote_Key {
  id: UUIDString;
  __typename?: 'SessionNote_Key';
}

export interface UpdateAppointmentStatusData {
  appointment_update?: Appointment_Key | null;
}

export interface UpdateAppointmentStatusVariables {
  id: UUIDString;
  status: string;
}

export interface UpdateJournalEntryData {
  journalEntry_update?: JournalEntry_Key | null;
}

export interface UpdateJournalEntryVariables {
  id: UUIDString;
  mood?: number | null;
}

export interface UpdateProfessionalProfileData {
  professionalProfile_update?: ProfessionalProfile_Key | null;
}

export interface UpdateProfessionalProfileVariables {
  id: UUIDString;
  rate?: number | null;
}

export interface UpdateResourceData {
  resource_update?: Resource_Key | null;
}

export interface UpdateResourceVariables {
  id: UUIDString;
  difficulty?: string | null;
}

export interface UpdateSessionNoteData {
  sessionNote_update?: SessionNote_Key | null;
}

export interface UpdateSessionNoteVariables {
  id: UUIDString;
  content: string;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  name: string;
  bio: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetCurrentUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
  operationName: string;
}
export const getCurrentUserRef: GetCurrentUserRef;

export function getCurrentUser(options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;
export function getCurrentUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface CreateJournalEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateJournalEntryVariables): MutationRef<CreateJournalEntryData, CreateJournalEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateJournalEntryVariables): MutationRef<CreateJournalEntryData, CreateJournalEntryVariables>;
  operationName: string;
}
export const createJournalEntryRef: CreateJournalEntryRef;

export function createJournalEntry(vars: CreateJournalEntryVariables): MutationPromise<CreateJournalEntryData, CreateJournalEntryVariables>;
export function createJournalEntry(dc: DataConnect, vars: CreateJournalEntryVariables): MutationPromise<CreateJournalEntryData, CreateJournalEntryVariables>;

interface UpdateJournalEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateJournalEntryVariables): MutationRef<UpdateJournalEntryData, UpdateJournalEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateJournalEntryVariables): MutationRef<UpdateJournalEntryData, UpdateJournalEntryVariables>;
  operationName: string;
}
export const updateJournalEntryRef: UpdateJournalEntryRef;

export function updateJournalEntry(vars: UpdateJournalEntryVariables): MutationPromise<UpdateJournalEntryData, UpdateJournalEntryVariables>;
export function updateJournalEntry(dc: DataConnect, vars: UpdateJournalEntryVariables): MutationPromise<UpdateJournalEntryData, UpdateJournalEntryVariables>;

interface DeleteJournalEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteJournalEntryVariables): MutationRef<DeleteJournalEntryData, DeleteJournalEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteJournalEntryVariables): MutationRef<DeleteJournalEntryData, DeleteJournalEntryVariables>;
  operationName: string;
}
export const deleteJournalEntryRef: DeleteJournalEntryRef;

export function deleteJournalEntry(vars: DeleteJournalEntryVariables): MutationPromise<DeleteJournalEntryData, DeleteJournalEntryVariables>;
export function deleteJournalEntry(dc: DataConnect, vars: DeleteJournalEntryVariables): MutationPromise<DeleteJournalEntryData, DeleteJournalEntryVariables>;

interface GetJournalEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetJournalEntryVariables): QueryRef<GetJournalEntryData, GetJournalEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetJournalEntryVariables): QueryRef<GetJournalEntryData, GetJournalEntryVariables>;
  operationName: string;
}
export const getJournalEntryRef: GetJournalEntryRef;

export function getJournalEntry(vars: GetJournalEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetJournalEntryData, GetJournalEntryVariables>;
export function getJournalEntry(dc: DataConnect, vars: GetJournalEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetJournalEntryData, GetJournalEntryVariables>;

interface ListMyJournalEntriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyJournalEntriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyJournalEntriesData, undefined>;
  operationName: string;
}
export const listMyJournalEntriesRef: ListMyJournalEntriesRef;

export function listMyJournalEntries(options?: ExecuteQueryOptions): QueryPromise<ListMyJournalEntriesData, undefined>;
export function listMyJournalEntries(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyJournalEntriesData, undefined>;

interface CreateProfessionalProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProfessionalProfileVariables): MutationRef<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProfessionalProfileVariables): MutationRef<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;
  operationName: string;
}
export const createProfessionalProfileRef: CreateProfessionalProfileRef;

export function createProfessionalProfile(vars: CreateProfessionalProfileVariables): MutationPromise<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;
export function createProfessionalProfile(dc: DataConnect, vars: CreateProfessionalProfileVariables): MutationPromise<CreateProfessionalProfileData, CreateProfessionalProfileVariables>;

interface UpdateProfessionalProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProfessionalProfileVariables): MutationRef<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProfessionalProfileVariables): MutationRef<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;
  operationName: string;
}
export const updateProfessionalProfileRef: UpdateProfessionalProfileRef;

export function updateProfessionalProfile(vars: UpdateProfessionalProfileVariables): MutationPromise<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;
export function updateProfessionalProfile(dc: DataConnect, vars: UpdateProfessionalProfileVariables): MutationPromise<UpdateProfessionalProfileData, UpdateProfessionalProfileVariables>;

interface DeleteProfessionalProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProfessionalProfileVariables): MutationRef<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProfessionalProfileVariables): MutationRef<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;
  operationName: string;
}
export const deleteProfessionalProfileRef: DeleteProfessionalProfileRef;

export function deleteProfessionalProfile(vars: DeleteProfessionalProfileVariables): MutationPromise<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;
export function deleteProfessionalProfile(dc: DataConnect, vars: DeleteProfessionalProfileVariables): MutationPromise<DeleteProfessionalProfileData, DeleteProfessionalProfileVariables>;

interface GetProfessionalProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProfessionalProfileVariables): QueryRef<GetProfessionalProfileData, GetProfessionalProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProfessionalProfileVariables): QueryRef<GetProfessionalProfileData, GetProfessionalProfileVariables>;
  operationName: string;
}
export const getProfessionalProfileRef: GetProfessionalProfileRef;

export function getProfessionalProfile(vars: GetProfessionalProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetProfessionalProfileData, GetProfessionalProfileVariables>;
export function getProfessionalProfile(dc: DataConnect, vars: GetProfessionalProfileVariables, options?: ExecuteQueryOptions): QueryPromise<GetProfessionalProfileData, GetProfessionalProfileVariables>;

interface ListProfessionalProfilesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProfessionalProfilesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProfessionalProfilesData, undefined>;
  operationName: string;
}
export const listProfessionalProfilesRef: ListProfessionalProfilesRef;

export function listProfessionalProfiles(options?: ExecuteQueryOptions): QueryPromise<ListProfessionalProfilesData, undefined>;
export function listProfessionalProfiles(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProfessionalProfilesData, undefined>;

interface CreateAppointmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAppointmentVariables): MutationRef<CreateAppointmentData, CreateAppointmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAppointmentVariables): MutationRef<CreateAppointmentData, CreateAppointmentVariables>;
  operationName: string;
}
export const createAppointmentRef: CreateAppointmentRef;

export function createAppointment(vars: CreateAppointmentVariables): MutationPromise<CreateAppointmentData, CreateAppointmentVariables>;
export function createAppointment(dc: DataConnect, vars: CreateAppointmentVariables): MutationPromise<CreateAppointmentData, CreateAppointmentVariables>;

interface UpdateAppointmentStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAppointmentStatusVariables): MutationRef<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAppointmentStatusVariables): MutationRef<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;
  operationName: string;
}
export const updateAppointmentStatusRef: UpdateAppointmentStatusRef;

export function updateAppointmentStatus(vars: UpdateAppointmentStatusVariables): MutationPromise<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;
export function updateAppointmentStatus(dc: DataConnect, vars: UpdateAppointmentStatusVariables): MutationPromise<UpdateAppointmentStatusData, UpdateAppointmentStatusVariables>;

interface DeleteAppointmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAppointmentVariables): MutationRef<DeleteAppointmentData, DeleteAppointmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAppointmentVariables): MutationRef<DeleteAppointmentData, DeleteAppointmentVariables>;
  operationName: string;
}
export const deleteAppointmentRef: DeleteAppointmentRef;

export function deleteAppointment(vars: DeleteAppointmentVariables): MutationPromise<DeleteAppointmentData, DeleteAppointmentVariables>;
export function deleteAppointment(dc: DataConnect, vars: DeleteAppointmentVariables): MutationPromise<DeleteAppointmentData, DeleteAppointmentVariables>;

interface GetAppointmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAppointmentVariables): QueryRef<GetAppointmentData, GetAppointmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAppointmentVariables): QueryRef<GetAppointmentData, GetAppointmentVariables>;
  operationName: string;
}
export const getAppointmentRef: GetAppointmentRef;

export function getAppointment(vars: GetAppointmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAppointmentData, GetAppointmentVariables>;
export function getAppointment(dc: DataConnect, vars: GetAppointmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetAppointmentData, GetAppointmentVariables>;

interface ListMyAppointmentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyAppointmentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyAppointmentsData, undefined>;
  operationName: string;
}
export const listMyAppointmentsRef: ListMyAppointmentsRef;

export function listMyAppointments(options?: ExecuteQueryOptions): QueryPromise<ListMyAppointmentsData, undefined>;
export function listMyAppointments(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyAppointmentsData, undefined>;

interface CreateSessionNoteRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSessionNoteVariables): MutationRef<CreateSessionNoteData, CreateSessionNoteVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateSessionNoteVariables): MutationRef<CreateSessionNoteData, CreateSessionNoteVariables>;
  operationName: string;
}
export const createSessionNoteRef: CreateSessionNoteRef;

export function createSessionNote(vars: CreateSessionNoteVariables): MutationPromise<CreateSessionNoteData, CreateSessionNoteVariables>;
export function createSessionNote(dc: DataConnect, vars: CreateSessionNoteVariables): MutationPromise<CreateSessionNoteData, CreateSessionNoteVariables>;

interface UpdateSessionNoteRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSessionNoteVariables): MutationRef<UpdateSessionNoteData, UpdateSessionNoteVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSessionNoteVariables): MutationRef<UpdateSessionNoteData, UpdateSessionNoteVariables>;
  operationName: string;
}
export const updateSessionNoteRef: UpdateSessionNoteRef;

export function updateSessionNote(vars: UpdateSessionNoteVariables): MutationPromise<UpdateSessionNoteData, UpdateSessionNoteVariables>;
export function updateSessionNote(dc: DataConnect, vars: UpdateSessionNoteVariables): MutationPromise<UpdateSessionNoteData, UpdateSessionNoteVariables>;

interface DeleteSessionNoteRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSessionNoteVariables): MutationRef<DeleteSessionNoteData, DeleteSessionNoteVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteSessionNoteVariables): MutationRef<DeleteSessionNoteData, DeleteSessionNoteVariables>;
  operationName: string;
}
export const deleteSessionNoteRef: DeleteSessionNoteRef;

export function deleteSessionNote(vars: DeleteSessionNoteVariables): MutationPromise<DeleteSessionNoteData, DeleteSessionNoteVariables>;
export function deleteSessionNote(dc: DataConnect, vars: DeleteSessionNoteVariables): MutationPromise<DeleteSessionNoteData, DeleteSessionNoteVariables>;

interface GetSessionNoteRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSessionNoteVariables): QueryRef<GetSessionNoteData, GetSessionNoteVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSessionNoteVariables): QueryRef<GetSessionNoteData, GetSessionNoteVariables>;
  operationName: string;
}
export const getSessionNoteRef: GetSessionNoteRef;

export function getSessionNote(vars: GetSessionNoteVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionNoteData, GetSessionNoteVariables>;
export function getSessionNote(dc: DataConnect, vars: GetSessionNoteVariables, options?: ExecuteQueryOptions): QueryPromise<GetSessionNoteData, GetSessionNoteVariables>;

interface ListSessionNotesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSessionNotesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListSessionNotesData, undefined>;
  operationName: string;
}
export const listSessionNotesRef: ListSessionNotesRef;

export function listSessionNotes(options?: ExecuteQueryOptions): QueryPromise<ListSessionNotesData, undefined>;
export function listSessionNotes(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListSessionNotesData, undefined>;

interface CreateResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateResourceVariables): MutationRef<CreateResourceData, CreateResourceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateResourceVariables): MutationRef<CreateResourceData, CreateResourceVariables>;
  operationName: string;
}
export const createResourceRef: CreateResourceRef;

export function createResource(vars: CreateResourceVariables): MutationPromise<CreateResourceData, CreateResourceVariables>;
export function createResource(dc: DataConnect, vars: CreateResourceVariables): MutationPromise<CreateResourceData, CreateResourceVariables>;

interface UpdateResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateResourceVariables): MutationRef<UpdateResourceData, UpdateResourceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateResourceVariables): MutationRef<UpdateResourceData, UpdateResourceVariables>;
  operationName: string;
}
export const updateResourceRef: UpdateResourceRef;

export function updateResource(vars: UpdateResourceVariables): MutationPromise<UpdateResourceData, UpdateResourceVariables>;
export function updateResource(dc: DataConnect, vars: UpdateResourceVariables): MutationPromise<UpdateResourceData, UpdateResourceVariables>;

interface DeleteResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteResourceVariables): MutationRef<DeleteResourceData, DeleteResourceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteResourceVariables): MutationRef<DeleteResourceData, DeleteResourceVariables>;
  operationName: string;
}
export const deleteResourceRef: DeleteResourceRef;

export function deleteResource(vars: DeleteResourceVariables): MutationPromise<DeleteResourceData, DeleteResourceVariables>;
export function deleteResource(dc: DataConnect, vars: DeleteResourceVariables): MutationPromise<DeleteResourceData, DeleteResourceVariables>;

interface GetResourceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetResourceVariables): QueryRef<GetResourceData, GetResourceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetResourceVariables): QueryRef<GetResourceData, GetResourceVariables>;
  operationName: string;
}
export const getResourceRef: GetResourceRef;

export function getResource(vars: GetResourceVariables, options?: ExecuteQueryOptions): QueryPromise<GetResourceData, GetResourceVariables>;
export function getResource(dc: DataConnect, vars: GetResourceVariables, options?: ExecuteQueryOptions): QueryPromise<GetResourceData, GetResourceVariables>;

interface ListResourcesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListResourcesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListResourcesData, undefined>;
  operationName: string;
}
export const listResourcesRef: ListResourcesRef;

export function listResources(options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;
export function listResources(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListResourcesData, undefined>;

