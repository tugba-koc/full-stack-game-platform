import React, { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

type HistoryView = 'table' | 'chart';

const HistoryViewSelector = memo(function HistoryViewSelector({
  historyView,
  onHistoryViewChange,
}: {
  historyView: HistoryView;
  onHistoryViewChange: (view: HistoryView) => void;
}) {
  return (
    <View
      className='w-52 flex-row rounded-md bg-[#eee7dc] p-1'
      accessibilityRole='tablist'
    >
      {(['table', 'chart'] as const).map((view) => {
        const isSelected = historyView === view;

        return (
          <Pressable
            key={view}
            accessibilityRole='tab'
            accessibilityState={{ selected: isSelected }}
            className={`flex-1 items-center rounded-md py-2 ${
              isSelected ? 'bg-white' : ''
            }`}
            onPress={() => onHistoryViewChange(view)}
          >
            <Text
              className={`text-sm font-bold capitalize ${
                isSelected ? 'text-[#1f1b17]' : 'text-[#6c6259]'
              }`}
            >
              {view}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

export default HistoryViewSelector;
