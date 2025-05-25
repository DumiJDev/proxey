import { createRoute as createRoute_1 } from "@vaadin/hilla-file-router/runtime.js";
import type { AgnosticRoute as AgnosticRoute_1 } from "@vaadin/hilla-file-router/types.js";
import * as Page_1 from "../views/@index.js";
import * as Layout_1 from "../views/@layout.js";
import * as Page_2 from "../views/app/@index.js";
import * as Layout_2 from "../views/app/@layout.js";
import * as Page_3 from "../views/auth/@index.js";
const routes: readonly AgnosticRoute_1[] = [
    createRoute_1("", Layout_1, [
        createRoute_1("", Page_1),
        createRoute_1("app", Layout_2, [
            createRoute_1("", Page_2)
        ]),
        createRoute_1("auth", [
            createRoute_1("", Page_3)
        ])
    ])
];
export default routes;
