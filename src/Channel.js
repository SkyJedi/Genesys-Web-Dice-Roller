import React, { Component } from 'react';
import './index.css';
import { version } from '../package.json';

// The "Your data" line: what is kept, where, for how long, how to remove it, and the policy link.
export const POLICY = 'https://somethingveryclever.com/policies.html#data';

class Channel extends Component {
  fields = {};


  setChannel(stop) {
    stop.preventDefault();
    var channel = this.fields.channel.value.replace(/\W/g, '').toLowerCase();
;
    var user = this.fields.user.value.replace(/\W/g, '');
    this.props.setFormChan(channel, user);
  }

  render() {
    return (
      <div className='entry-page'>
      <main className='card'>
      <img className='logo' src={`/favicon.png`} alt='' />
      <h1>D1-C3</h1>
      <p className='tag'>Dice roller and table assistant for tabletop RPGs</p>
      <form onSubmit={this.setChannel.bind(this)}>
        <label htmlFor='channel'>Channel name</label>
        <input id='channel' ref={el => { this.fields.channel = el; }} name="channel" placeholder="Channel Name" autoComplete='off' />
        <label htmlFor='user'>Your name</label>
        <input id='user' ref={el => { this.fields.user = el; }} name="user" placeholder="User Name" autoComplete='off' />
        <button>Enter</button>
      </form>
        <p className='foot help'>
          How it works: pick a channel name and share it with your group; everyone who enters the same name sits at the same table.
          Click dice to build a pool, press Roll, and the result shows in the log for everyone.
        </p>
        <p className='foot data'>
          Your data: the names, chat, character sheets, rolls and initiative typed at a table are saved in Google&rsquo;s database
          under the channel name until someone uses Session &rarr; Delete Channel. Tables are not private, so don&rsquo;t type anything
          you wouldn&rsquo;t make public. <a href={POLICY}>Data policy</a>
        </p>
        <p className='foot'>
          Created by SkyJedi<br/>
          An assistant (dice roller, chat, Story Point tracker, character tracker, initiative tracker) for Fantasy Flight Games, Genesys<br/>
          <span className='version'>Version {version}</span>
        </p>
      </main>
      </div>
    );
  }
}
  export default Channel;
