export interface Action {
  children: string;
  onClick: () => void | Promise<void>;
  isDisabled?: boolean;
  closeActionPanel?: () => void;
}

export const ActionPanelItem = ({ children, onClick, isDisabled, closeActionPanel }: Action) => {
  return (
    <button
      className="w-full rounded py-1 pl-2 pr-8 text-left text-black hover:bg-alto/50 disabled:pointer-events-none disabled:opacity-25"
      disabled={isDisabled}
      onClick={() => {
        onClick();
        if (closeActionPanel) closeActionPanel();
      }}
      data-testid="action"
    >
      {children}
    </button>
  );
};
