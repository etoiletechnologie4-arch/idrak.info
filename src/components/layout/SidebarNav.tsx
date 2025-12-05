'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";
import Logo from "../Logo";
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function SidebarNav() {
  const pathname = usePathname();

  const renderCategory = (category: (typeof categories)[0]) => {
    const isActive = pathname === `/category/${category.slug}`;

    if (category.subCategories) {
      const isChildActive = category.subCategories.some(sub => pathname === `/category/${sub.slug}`);
      return (
        <Accordion key={category.slug} type="single" collapsible defaultValue={isChildActive ? category.slug : undefined}>
          <AccordionItem value={category.slug} className="border-none">
            <SidebarMenuItem className="p-0">
                <AccordionTrigger
                  className={cn(
                      "flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-start text-sm outline-none ring-sidebar-ring transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&[data-state=open]>svg:last-child]:rotate-180",
                      isChildActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                  )}
                >
                    <div className="flex items-center gap-2">
                      <category.icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{category.name}</span>
                    </div>
                </AccordionTrigger>
            </SidebarMenuItem>
            <AccordionContent className="pb-0 ps-4">
              <SidebarMenuSub>
                {category.subCategories.map(sub => (
                  <SidebarMenuItem key={sub.slug}>
                    <Link href={`/category/${sub.slug}`} legacyBehavior passHref>
                        <SidebarMenuSubButton
                          as="a"
                          isActive={pathname === `/category/${sub.slug}`}
                          className="w-full justify-start"
                        >
                            <sub.icon className="h-4 w-4 shrink-0" />
                            <span className="truncate">{sub.name}</span>
                        </SidebarMenuSubButton>
                    </Link>
                  </SidebarMenuItem>
                ))}
              </SidebarMenuSub>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    }

    return (
      <SidebarMenuItem key={category.slug}>
        <Link href={`/category/${category.slug}`} passHref>
          <SidebarMenuButton isActive={isActive} className="w-full justify-start" asChild>
            <span>
              <category.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{category.name}</span>
            </span>
          </SidebarMenuButton>
        </Link>
      </SidebarMenuItem>
    );
  };

  return (
    <>
      <SidebarHeader className="border-b">
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {categories.map(renderCategory)}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
