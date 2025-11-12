import React from 'react';
import UseActionStateHook from '../component/UseActionStateHook';
import UseactionEg2 from '../component/UseactionEg2';
import UserefHook from '../component/UserefHook';
import GameCom from '../Game/GameCom';

export default function About() {
  return (
    <div>
      About
      <UseActionStateHook/>
      <UseactionEg2/>
      <UserefHook/>
      <GameCom/>
    </div>
  );
}
