import React from 'react';
import { Composition, Folder } from 'remotion';
import { ActingTest, EntitySheet, LiaExpressionSheet } from './sheets/Sheets';

export const RemotionRoot: React.FC = () => (
  <Folder name="Assets">
    <Composition id="LiaExpressionSheet" component={LiaExpressionSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="EntitySheet" component={EntitySheet} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="ActingTest" component={ActingTest} durationInFrames={160} fps={30} width={1080} height={1080} />
  </Folder>
);
