import arch from './arch.js';
import mentalLoop from './mental-loop.js';
import runServe from './run-serve.js';
import runBridge from './run-bridge.js';
import messageFlow from './message-flow.js';
import pendingChoice from './pending-choice.js';
import transport from './transport.js';
import sessionLifecycle from './session-lifecycle.js';
import backendStream from './backend-stream.js';
import gatewayDispatch from './gateway-dispatch.js';
import orchestratorTurn from './orchestrator-turn.js';
import pluginWriting from './plugin-writing.js';
import pluginLifecycle from './plugin-lifecycle.js';
import quickstart from './quickstart.js';
import serviceLifecycle from './service-lifecycle.js';
import configFlow from './config-flow.js';

// name → (lang) => { nodes, edges, height, caption }
export const SPECS = {
	// the flagship architecture ring — reused wherever the deps picture appears
	arch,
	hexagonal: arch,
	'mental-deps': arch,
	'mental-loop': mentalLoop,
	'run-serve': runServe,
	'run-bridge': runBridge,
	'message-flow': messageFlow,
	'pending-choice': pendingChoice,
	transport,
	'session-lifecycle': sessionLifecycle,
	'backend-stream': backendStream,
	'gateway-dispatch': gatewayDispatch,
	'orchestrator-turn': orchestratorTurn,
	'plugin-writing': pluginWriting,
	'plugin-lifecycle': pluginLifecycle,
	quickstart,
	'service-lifecycle': serviceLifecycle,
	'config-flow': configFlow
};
