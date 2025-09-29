// @ts-nocheck

/* eslint-disable */
/**
 * Copyright 2025 Beijing Volcano Engine Technology Co., Ltd. All Rights Reserved.
 * SPDX-license-identifier: BSD-3-Clause
 */

import { useDispatch } from 'react-redux';
import { Button, Message } from '@arco-design/web-react';
import { isMobile } from '@/utils/utils';
import InvokeButton from '@/pages/MainPage/MainArea/Antechamber/InvokeButton';
import { useJoin, useScene } from '@/lib/useCommon';
import AIChangeCard from '@/components/AiChangeCard';
import { updateFullScreen, updateRTCConfig, RTCConfig } from '@/store/slices/room';
import style from './index.module.less';
import { checkSessionStatus, createSession } from '@/app/index';
import { useState } from 'react';

function Antechamber() {
  const dispatch = useDispatch();
  const [joining, dispatchJoin] = useJoin();
  const { isScreenMode } = useScene();

  const [sessionLoading, setSessionLoading] = useState(false);
  const [interviewSessionId, setInterviewSessionId] = useState('');
  const startInterview = () => {
    setSessionLoading(true);
    createSession()
      .then((res) => {
        if (!res.data) {
          Message.error('获取会话失败，请稍后重试');
          return;
        }
        setInterviewSessionId(res.data?.interview_session_id);

        const rtcConfig: RTCConfig = {
          AppId: res.data.rtc_app_id,
          RoomId: res.data.room_id,
          UserId: res.data.rtc_user_id,
          Token: res.data.room_token,
        };

        const scenes = [
          {
            rtc: rtcConfig,
            scene: {
              icon: 'https://lf3-rtc-demo.volccdn.com/obj/rtc-aigc-assets/DoubaoAvatar.png',
              name: '自定义助手',
              id: 'Custom',
              botName: 'Huoshan01',
              isInterruptMode: true,
              isVision: false,
              isScreenMode: false,
            },
          },
        ];

        dispatch(
          updateRTCConfig(
            scenes.reduce<Record<string, RTCConfig>>((prev, cur) => {
              prev[cur.scene.id] = cur.rtc;
              return prev;
            }, {})
          )
        );

        dispatch(updateFullScreen({ isFullScreen: !isMobile() && !isScreenMode })); // 初始化
      })
      .finally(() => {
        setSessionLoading(false);
      });
  };

  const handleJoinRoom = () => {
    checkSessionStatus(interviewSessionId).then((res) => {
      if (!res.data) {
        Message.error('获取会话状态失败，请稍后重试');
        return;
      }
      if (res.data.status === 'pending') {
        Message.warning('面试官还没有准备好，请稍后再试');
        return;
      }
      if (!joining) {
        dispatchJoin();
      }
    });
  };

  return (
    <div className={`${style.wrapper} ${isMobile() ? style.mobile : ''}`}>
      <AIChangeCard />
      <Button shape="round" type="primary" onClick={startInterview} loading={sessionLoading}>
        1. 开始面试房间
      </Button>
      <InvokeButton onClick={handleJoinRoom} loading={joining} className={style['invoke-btn']} />
      {isMobile() ? null : (
        <div className={style.description}>Powered by 豆包大模型和火山引擎视频云 RTC</div>
      )}
    </div>
  );
}

export default Antechamber;
