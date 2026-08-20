const travelData = [
    {
        id: 1,
        title: "제주도 여행",
        description: "푸른 바다와 맛있는 음식이 있는 제주도",
        region: "제주",
        category: "자연",
        image: "/images/jeju.jpg",
        detail: `
            제주도는 아름다운 바다와 자연경관을 즐길 수 있는
            대한민국 대표 여행지입니다.

            성산일출봉, 협재해수욕장, 한라산 등을 둘러보고
            제주도의 다양한 음식도 즐겨보세요.
        `,
        places: [
            "성산일출봉",
            "협재해수욕장",
            "한라산",
            "애월 해안도로"
        ]
    },

    {
        id: 2,
        title: "서울 여행",
        description: "서울의 대표적인 관광지를 둘러보는 여행",
        region: "서울",
        category: "관광",
        image: "/images/seoul.jpg",
        detail: `
            대한민국의 수도 서울에서 역사와 문화를 함께
            경험할 수 있는 여행입니다.

            경복궁과 북촌한옥마을부터 명동과 한강까지
            다양한 장소를 둘러볼 수 있습니다.
        `,
        places: [
            "경복궁",
            "북촌한옥마을",
            "명동",
            "남산서울타워",
            "한강"
        ]
    },

    {
        id: 3,
        title: "부산 여행",
        description: "해운대와 광안리를 즐기는 부산 여행",
        region: "부산",
        category: "자연",
        image: "/images/busan.jpg",
        detail: `
            아름다운 바다와 맛있는 음식으로 유명한 부산을
            여행해보세요.

            해운대와 광안리에서 바다를 즐기고
            부산의 다양한 먹거리를 경험할 수 있습니다.
        `,
        places: [
            "해운대해수욕장",
            "광안리해수욕장",
            "감천문화마을",
            "자갈치시장"
        ]
    }
];

export default travelData;