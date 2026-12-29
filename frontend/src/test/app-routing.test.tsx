import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("App routing (EN + /bn mirror + Admin)", () => {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
  });

  const expectedPaths = [
    "/",
    "/bn",
    "/products",
    "/bn/products",
    "/products/lvtopsun-51-2v-100ah-lifepo4-wall",
    "/bn/products/lvtopsun-51-2v-100ah-lifepo4-wall",
    "/solutions",
    "/bn/solutions",
    "/projects",
    "/bn/projects",
    "/calculator",
    "/bn/calculator",
    "/compatibility",
    "/bn/compatibility",
    "/compare",
    "/bn/compare",
    "/about",
    "/bn/about",
    "/faq",
    "/bn/faq",
    "/contact",
    "/bn/contact",
    "/track-order",
    "/bn/track-order",
    "/privacy",
    "/bn/privacy",
    "/terms",
    "/bn/terms",
    "/checkout",
    "/bn/checkout",
    "/login",
    "/register",
    "/forgot-password",
    "/account",
    "/admin",
    "/admin/orders",
    "/admin/brands",
  ];

  for (const path of expectedPaths) {
    it(`matches route ${path}`, () => {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  }
});
