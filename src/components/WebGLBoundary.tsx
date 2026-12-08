import { Component, type ReactNode } from "react";

/**
 * If the 3D crashes (no WebGL, old GPU, model error), show `fallback`
 * instead of a blank page. React needs a class component for this.
 */
export default class WebGLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("3D scene failed:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
