import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state = { hasError: false } }
  static getDerivedStateFromError(){ return { hasError: true } }
  componentDidCatch(err, info){ console.error('App crashed:', err, info) }
  render(){
    if (this.state.hasError) {
      return <div style={{padding:16}}>Something went wrong. Open the browser Console for details.</div>
    }
    return this.props.children
  }
}
