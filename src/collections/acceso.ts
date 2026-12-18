import type { Access } from "payload";

export const lecturaPublica: Access = () => true;

export const soloEquipo: Access = ({ req: { user } }) => Boolean(user);
