import { Popover } from '@lib';
import { clsx } from '../clsx';
import { styled } from '../utils';

const Trigger = styled(Popover.Trigger)(clsx.trigger);
const Content = styled(Popover.Content)(clsx.content);

const clsxLabel = 'grid text-sm mb-2';
const clsxInput = 'p-1 leading-4 border rounded bg-white';

export default () => (
  <div className="flex gap-2">
    <Popover>
      <Trigger>Not modal</Trigger>
      <Content className="w-75">
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum,
          ipsum quod rem tempora at suscipit voluptate voluptatem ipsa hic iste
          laudantium atque quia maiores natus? Dolorum doloremque aliquam
          quisquam facilis?
        </p>
      </Content>
    </Popover>
    <Popover>
      <Trigger>Modal</Trigger>
      <Content className="w-50 p-2" modal>
        <label className={clsxLabel}>
          Username
          <input name="username" autoComplete="off" className={clsxInput} />
        </label>
        <label className={clsxLabel}>
          Password
          <input name="password" autoComplete="off" className={clsxInput} />
        </label>
        <button className={`ml-auto ${clsx.trigger}`}>Login</button>
      </Content>
    </Popover>
  </div>
);
