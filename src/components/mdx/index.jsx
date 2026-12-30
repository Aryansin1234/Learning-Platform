import CodeBlock from './CodeBlock.jsx';
import Mermaid from './Mermaid.jsx';
import { Callout, Compare, KeyNumbers, ProsCons, QA, Table } from './Blocks.jsx';
import Walkthrough from './Walkthrough.jsx';
import ErrorBoundary from '../ErrorBoundary.jsx';
import * as widgets from '../../widgets/index.js';

// Each simulator is isolated so a bug in one can't blank the whole page.
const safeWidgets = Object.fromEntries(
  Object.entries(widgets).map(([name, W]) => [
    name,
    (props) => (
      <ErrorBoundary label={`${name} failed to load`}>
        <W {...props} />
      </ErrorBoundary>
    ),
  ])
);

// Every component an .mdx topic can use without importing it.
export const mdxComponents = {
  pre: CodeBlock,
  table: Table,
  Callout,
  QA,
  ProsCons,
  Compare,
  KeyNumbers,
  Mermaid,
  Walkthrough,
  ...safeWidgets,
};
