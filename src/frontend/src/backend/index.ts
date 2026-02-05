import { Actor, HttpAgent } from '@dfinity/agent';
import { idlFactory } from '../backend.did';
import type { backendInterface } from '../backend';

const canisterId = import.meta.env.VITE_BACKEND_CANISTER_ID || 'rrkah-fqaaa-aaaaa-aaaaq-cai';

export async function createActor(options?: { agentOptions?: any }): Promise<backendInterface> {
  const agent = new HttpAgent({
    host: import.meta.env.VITE_DFX_NETWORK === 'ic' ? 'https://ic0.app' : 'http://localhost:4943',
    ...options?.agentOptions,
  });

  if (import.meta.env.VITE_DFX_NETWORK !== 'ic') {
    await agent.fetchRootKey();
  }

  return Actor.createActor(idlFactory, {
    agent,
    canisterId,
  });
}
