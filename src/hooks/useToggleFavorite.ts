import { useRouter } from "@tanstack/react-router";
import { useCallback } from "react";

import { updateRecipeFn } from "#/functions/recipe.functions";
import type { Recipe } from "#/lib/types";
import { useToast } from "#/providers/ToastProvider";

export function useToggleFavorite() {
  const router = useRouter();
  const { showToast } = useToast();

  return useCallback(
    async (recipe: Recipe) => {
      try {
        await updateRecipeFn({
          data: { id: recipe.id, data: { favorite: !recipe.favorite } },
        });
        showToast(recipe.favorite ? "Dihapus dari favorit" : "Disimpan ke favorit");
        await router.invalidate();
      } catch (error) {
        console.error("Gagal memperbarui favorit:", error);
        showToast("Gagal memperbarui favorit.", { variant: "danger" });
      }
    },
    [router, showToast],
  );
}
