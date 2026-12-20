export interface NavigationLink {
  label: string;
  href: string;
}

export interface NavigationDropdown {
  label: string;
  children: readonly NavigationLink[];
}

export type NavigationItem =
  | NavigationLink
  | NavigationDropdown;