import { ref } from "vue";
import type { Ref } from "vue";
import type { StatementItem } from "../types";
import { STATEMENT_ITEMS } from "../constants/constants";

export function useStatement() {
  const statementItems: Ref<StatementItem[]> = ref(STATEMENT_ITEMS);

  const competence: Ref<string> = ref(
    Object.keys(STATEMENT_ITEMS[0]).find((el) => el === "competence") as string
  );
  return { statementItems, competence };
}
