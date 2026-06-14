import { useEffect, useState } from 'react';
import { projectsRepo, productsRepo, newsRepo } from './store';
import type { ProjectDoc, ProductDoc, NewsDoc } from './types';

type ListState<T> = { data: T[]; loading: boolean };

function useList<T>(repo: { list: () => Promise<T[]> }): ListState<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    repo
      .list()
      .then((rows) => {
        if (active) setData(rows);
      })
      .catch(() => {
        if (active) setData([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [repo]);

  return { data, loading };
}

export function useProjects(): ListState<ProjectDoc> {
  return useList<ProjectDoc>(projectsRepo);
}

export function useProducts(): ListState<ProductDoc> {
  return useList<ProductDoc>(productsRepo);
}

/** Published news only, newest first (repos already sort by updatedAt desc). */
export function usePublishedNews(): ListState<NewsDoc> {
  const { data, loading } = useList<NewsDoc>(newsRepo);
  return { data: data.filter((n) => n.published), loading };
}

export function useNewsItem(id: string | undefined): {
  data: NewsDoc | null;
  loading: boolean;
} {
  const [data, setData] = useState<NewsDoc | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let active = true;
    newsRepo
      .get(id)
      .then((doc) => {
        if (active) setData(doc);
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { data, loading };
}
