import { get } from "@/lib/api";
import type { Paginated } from "@/types/common";
import type { SpecialistListItem, SpecialistsQuery } from "@/types/specialist";

export const specialistsApi = {
    list: (params: SpecialistsQuery) =>
        get<Paginated<SpecialistListItem>>("/admin/specialists", { params }),
};
