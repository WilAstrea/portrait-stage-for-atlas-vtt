import './dom-helpers';
import { StageRenderer } from '../../src/stage/StageRenderer';
import * as ops from '../../src/stage/stageState';
import { DEFAULT_LOOK, EMPTY_STAGE } from '../../src/stage/types';
(window as unknown as Record<string, unknown>).Stage = { StageRenderer, ops, DEFAULT_LOOK, EMPTY_STAGE };
