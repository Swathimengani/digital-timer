import {Component} from 'react'
import './index.css'

const PLAY_ICON = 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
const PAUSE_ICON = 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
const RESET_ICON = 'https://assets.ccbp.in/frontend/react-js/reset-icon-img.png'

class DigitalTimer extends Component {
  state = {
    timerLimit: 25,
    timeInSeconds: 25 * 60,
    isRunning: false,
    hasStarted: false,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  formatTime = seconds => {
    const minutes = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0')
    const secs = (seconds % 60).toString().padStart(2, '0')
    return `${minutes}:${secs}`
  }

  tick = () => {
    this.setState(prevState => {
      if (prevState.timeInSeconds === 0) {
        clearInterval(this.timerId)
        return {isRunning: false}
      }
      return {timeInSeconds: prevState.timeInSeconds - 1}
    })
  }

  onStartPause = () => {
    const {isRunning, timeInSeconds, timerLimit} = this.state

    if (isRunning) {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    } else {
      if (timeInSeconds === 0) {
        this.setState({timeInSeconds: timerLimit * 60})
      }
      this.timerId = setInterval(this.tick, 1000)
      this.setState({isRunning: true, hasStarted: true})
    }
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      timerLimit: 25,
      timeInSeconds: 25 * 60,
      isRunning: false,
      hasStarted: false,
    })
  }

  onDecrease = () => {
    const {timerLimit, hasStarted} = this.state
    if (!hasStarted && timerLimit > 1) {
      this.setState(prev => ({
        timerLimit: prev.timerLimit - 1,
        timeInSeconds: (prev.timerLimit - 1) * 60,
      }))
    }
  }

  onIncrease = () => {
    const {hasStarted} = this.state
    if (!hasStarted) {
      this.setState(prev => ({
        timerLimit: prev.timerLimit + 1,
        timeInSeconds: (prev.timerLimit + 1) * 60,
      }))
    }
  }

  render() {
    const {timerLimit, timeInSeconds, isRunning, hasStarted} = this.state
    const statusText = isRunning ? 'Running' : 'Paused'

    return (
      <div className="dt-app-container">
        <h1 className="dt-heading">Digital Timer</h1>
        <div className="dt-card">
          <div className="dt-timer-section">
            <div
              className="dt-elapsed-bg"
              style={{
                backgroundImage: `url(https://assets.ccbp.in/frontend/react-js/digital-timer-elapsed-bg.png)`,
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              {/* Status text must be <p> */}
              <p className="dt-timer-status">{statusText}</p>

              {/* Timer value must be <h1> */}
              <h1 className="dt-timer-display" data-testid="timer">
                {this.formatTime(timeInSeconds)}
              </h1>
            </div>
          </div>

          <div className="dt-controls-section">
            <div className="dt-limit-controls">
              <p className="dt-limit-label">Set Timer limit</p>
              <div className="dt-limit-actions">
                <button
                  className="dt-action-btn"
                  type="button"
                  onClick={this.onDecrease}
                  disabled={hasStarted}
                  data-testid="decrement"
                >
                  -
                </button>
                <p className="dt-limit-value" data-testid="limit">
                  {timerLimit}
                </p>
                <button
                  className="dt-action-btn"
                  type="button"
                  onClick={this.onIncrease}
                  disabled={hasStarted}
                  data-testid="increment"
                >
                  +
                </button>
              </div>
            </div>

            <div className="dt-play-reset-controls">
              <button
                className="dt-play-pause-btn"
                type="button"
                onClick={this.onStartPause}
                data-testid="start_pause"
              >
                <img
                  src={isRunning ? PAUSE_ICON : PLAY_ICON}
                  alt={isRunning ? 'pause icon' : 'play icon'}
                  className="dt-icon"
                />
                <span>{isRunning ? 'Pause' : 'Start'}</span>
              </button>

              <button
                className="dt-reset-btn"
                type="button"
                onClick={this.onReset}
                data-testid="reset"
              >
                <img src={RESET_ICON} alt="reset icon" className="dt-icon" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
