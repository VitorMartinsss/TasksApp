import moment from "moment";

const DATE_FORMAT = "DD/MM/YYYY";

// O prazo é opcional: vazio é aceito, mas se preenchido precisa ser uma data real.
export const isValidDeadline = (deadline?: string | null) =>
  !deadline?.trim() || moment(deadline, DATE_FORMAT, true).isValid();
