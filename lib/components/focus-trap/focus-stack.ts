type FocusTrapAPI = {
  disable(): void;
  enable(): void;
};

let stack: FocusTrapAPI[] = [];

function stackRemove(api: FocusTrapAPI) {
  return stack.filter((a) => a !== api);
}

export const FocusStack = {
  add(api: FocusTrapAPI) {
    if (api !== stack[0]) {
      stack[0]?.disable();
    }

    stack = stackRemove(api);
    stack.unshift(api);
  },

  remove(api: FocusTrapAPI) {
    stack = stackRemove(api);
    stack[0]?.enable();
  },
};
