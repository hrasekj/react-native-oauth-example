import { View as DefaultView } from 'react-native';

type ViewProps = DefaultView['props'];

function View({ children, ...props }: ViewProps) {
  return <DefaultView {...props}>{children}</DefaultView>;
}

export default View;
export type { ViewProps };
