import { createRoute as createRoute_1 } from "@vaadin/hilla-file-router/runtime.js";
import type { AgnosticRoute as AgnosticRoute_1 } from "@vaadin/hilla-file-router/types.js";
import * as Page_1 from "../views/@index.js";
import * as Layout_1 from "../views/@layout.js";
import * as Page_2 from "../views/app/@index.js";
import * as Layout_2 from "../views/app/@layout.js";
import * as Page_3 from "../views/app/configs/@index.js";
import * as Page_4 from "../views/app/logs/@index.js";
import * as Page_5 from "../views/app/servers/{id}.js";
import * as Page_6 from "../views/app/servers/@index.js";
import * as Page_7 from "../views/app/servers/new.js";
import * as Page_8 from "../views/app/settings/@index.js";
import * as Page_9 from "../views/app/upstream/{id}.js";
import * as Page_10 from "../views/app/upstream/@index.js";
import * as Page_11 from "../views/app/upstream/new.js";
import * as Page_12 from "../views/app/users/{id}.js";
import * as Page_13 from "../views/app/users/@index.js";
import * as Page_14 from "../views/app/users/new.js";
import * as Page_15 from "../views/auth/@index.js";
const routes: readonly AgnosticRoute_1[] = [
    createRoute_1("", Layout_1, [
        createRoute_1("", Page_1),
        createRoute_1("app", Layout_2, [
            createRoute_1("", Page_2),
            createRoute_1("configs", [
                createRoute_1("", Page_3)
            ]),
            createRoute_1("logs", [
                createRoute_1("", Page_4)
            ]),
            createRoute_1("servers", [
                createRoute_1("", Page_6),
                createRoute_1(":id", Page_5),
                createRoute_1("new", Page_7)
            ]),
            createRoute_1("settings", [
                createRoute_1("", Page_8)
            ]),
            createRoute_1("upstream", [
                createRoute_1("", Page_10),
                createRoute_1(":id", Page_9),
                createRoute_1("new", Page_11)
            ]),
            createRoute_1("users", [
                createRoute_1("", Page_13),
                createRoute_1(":id", Page_12),
                createRoute_1("new", Page_14)
            ])
        ]),
        createRoute_1("auth", [
            createRoute_1("", Page_15)
        ])
    ])
];
export default routes;
