import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type RefObject,
} from 'react';

type BranchContextValue = RefObject<Set<HTMLElement>>;

export function createBranch(name: string) {
  const BranchContext = createContext<BranchContextValue | null>(null);
  BranchContext.displayName = name;

  function useBranch() {
    const branchContext = useContext(BranchContext);
    const branchesRef = useRef(new Set<HTMLElement>());
    const branchRef = useRef<HTMLElement>(null);

    useEffect(() => {
      const branch = branchRef.current;

      if (branchContext?.current) {
        branchesRef.current = branchContext?.current;
      }

      if (branch) {
        branchesRef.current.add(branch);
        return () => {
          branchesRef.current.delete(branch);
        };
      }
    }, [branchContext]);

    return [branchRef, branchesRef] as const;
  }

  return [BranchContext, useBranch] as const;
}
