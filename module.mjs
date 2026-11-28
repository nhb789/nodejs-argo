// @ts-check
import { appRoot } from "@prisma/composer";
import nodejsService from "./service.mjs";

export default appRoot("lucky-teal-koala", ({ provision }) => {
  provision(nodejsService);
});
