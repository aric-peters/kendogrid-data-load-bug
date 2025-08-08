import { Routes } from "@angular/router";
import { Table } from "./table/table";
import { TableTwo } from "./table-two/table-two";

export const routes: Routes = [
  {
    path: "",
    component: Table,
  },
  {
    path: "table-two",
    component: TableTwo,
  },
];
