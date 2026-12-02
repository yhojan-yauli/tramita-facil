import { InferSubjects, MongoAbility } from '@casl/ability';
export declare class session {
    name: string;
    constructor(name: string);
}
export declare class server {
}
export declare enum Action {
    Manage = "manage",
    List = "list",
    Retrieve = "retrieve",
    Create = "create",
    Delete = "delete",
    Setting = "setting",
    Control = "control",
    App = "app",
    Read = "read",
    Send = "send"
}
export type SessionActions = Partial<Record<Extract<Action, Action.Delete | Action.Setting | Action.Control | Action.App | Action.Read | Action.Send>, boolean>>;
type Subjects = InferSubjects<typeof session | typeof server | 'session' | 'server'> | 'all';
type Actions = keyof typeof Action | Action | `${Action}`;
export type AppAbility = MongoAbility<[Actions, Subjects]>;
export {};
