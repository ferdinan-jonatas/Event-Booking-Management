import { query } from "./_generated/server";

export const get = query({
    args: {},
    handler: async (ctx) => {

        const a = await ctx.db
            .query("events")
            .collect();
        console.log(a)
        return a
    },
});