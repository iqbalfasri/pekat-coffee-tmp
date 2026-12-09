import { defineRelations } from "drizzle-orm";

import * as schema from "./schemas";

export const relations = defineRelations(schema, (r) => ({
  user: {
    sessions: r.many.session(),
    accounts: r.many.account(),
  },
  session: {
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
    }),
  },
  account: {
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
    }),
  },
  method: {
    recipes: r.many.recipe({
      from: r.method.id,
      to: r.recipe.methodId,
    }),
  },
  recipe: {
    method: r.one.method({
      from: r.recipe.methodId,
      to: r.method.id,
      optional: false,
    }),
    bean: r.one.bean({
      from: r.recipe.beanId,
      to: r.bean.id,
    }),
    brews: r.many.brew({
      from: r.recipe.id,
      to: r.brew.recipeId,
    }),
  },
  bean: {
    recipes: r.many.recipe({
      from: r.bean.id,
      to: r.recipe.beanId,
    }),
  },
  brew: {
    recipe: r.one.recipe({
      from: r.brew.recipeId,
      to: r.recipe.id,
      optional: false,
    }),
    user: r.one.user({
      from: r.brew.userId,
      to: r.user.id,
    }),
  },
}));
