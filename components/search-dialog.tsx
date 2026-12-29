'use client';

import { useStaticSearch } from 'fumadocs-core/search/client';
import { useMemo } from 'react';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from 'fumadocs-ui/components/dialog/search';
import type { SharedProps, SearchLink } from 'fumadocs-ui/contexts/search';

export default function CustomSearchDialog({ links = [], footer, ...props }: SharedProps & { links?: SearchLink[]; footer?: React.ReactNode }) {
  const search = useStaticSearch({
    from: '/next/api/search',
  });

  const defaultItems = useMemo(() => {
    if (links.length === 0) return null;
    return links.map(([name, link]) => ({
      type: 'page' as const,
      id: name,
      content: name,
      url: link,
    }));
  }, [links]);

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList defaultItems={defaultItems} />
        <SearchDialogFooter>{footer}</SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
