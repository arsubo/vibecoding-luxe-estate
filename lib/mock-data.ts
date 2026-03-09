export type PropertyType = 'SALE' | 'RENT';

export interface Property {
    id: string;
    title: string;
    location: string;
    price: number;
    priceFormatted: string;
    type: PropertyType;
    category?: string;
    beds: number;
    baths: number;
    area: number;
    yearBuilt?: number;
    badge?: string;
    isFeatured?: boolean;
    slug?: string;
    images?: string[];
    lat?: number;
    lng?: number;
    garage?: number;
    description?: string;
    amenities?: string[];
    agentName?: string;
    agentPhoto?: string;
    agentPhone?: string;
    agentEmail?: string;
}

export const featuredProperties: Property[] = [
    {
        id: "f1",
        title: "The Glass Pavilion",
        location: "Beverly Hills, California",
        price: 5250000,
        priceFormatted: "$5,250,000",
        type: "SALE",
        beds: 5,
        baths: 4.5,
        area: 4200,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCra-FKp81t0_OM8bWD55m2o9OOSnR_v7D0UilyExMImxyIcr9tIMZ2Py3HcC0ra_MtSsBkduMcwxUNKI9_iSXFFr_YRON1SF9hNM3fcYy-uG7N7uusL0Z367WINi1V7_GwfNQx-gsbUqLtzVi4ivFyqFQGb4qBs79bALeSFb6i3_ZnJnI1VVrN-VeZYHjfYyQI5C6zy90N3uxWZpwzIBhNoUDKKQjQ8EOEYPoyPTzhnh6b6AS3dkkFJ8t4xSDC6qjhMrQUoUPnAeM"],
        badge: "Exclusive",
        isFeatured: true,
    },
    {
        id: "f2",
        title: "Azure Heights Penthouse",
        location: "Downtown, Vancouver",
        price: 3800000,
        priceFormatted: "$3,800,000",
        type: "SALE",
        beds: 3,
        baths: 3,
        area: 2100,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDurAGHzg_fpQxFal-obkFVy1Q3WLPdueAQpz0itcQiRV-WfvulnBEDJbNeV8J06q4mX7PTtXYVJjX4-mHVr_khZLZxQ_s8f6fruGqzeqALyMu8wEHRK1EsOs9f4_jPmS7FxcdzrDkR88Wz0GjaPLXkTZRoJQfur59rxYRLi-WYcW-VU_gKS39CPLOMlftvqGvW0IOk5tXgst5mJ4WQM-ICN4vkdel9ido9YFUQga0OI10i6NSe5W4owt33-2YRi_b_ltdZW2QZC5s"],
        badge: "New Arrival",
        isFeatured: true,
    }
];

export const newProperties: Property[] = [
    {
        id: "n1",
        title: "Modern Family Home",
        location: "123 Pine St, Seattle",
        price: 850000,
        priceFormatted: "$850,000",
        type: "SALE",
        beds: 3,
        baths: 2,
        area: 120,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ9M7U6euA6_cXmYuXnej-N5IuawAW8ds-4G1mzfqmiBc13qXsPhf9_j_zTB8gfEunrBHo8xMsxYwCw_pl8fsxbxRkmyvLR1N9Tiye5ZJG7fwlLn9MwyBanXYhE0emGwp59es1FEyQTRQbmXLUKO74Yj34ZHqrqIkOtMKhP8CmRFvfoHT5LAe10105vUhKNkxIBvtt530nfLigSUTemOOcJMVNmsgactntRJUwOBU_TZzND7BYtDklr8uZcNYlQOK5U74-ufIf-E"],
        badge: "FOR SALE",
    },
    {
        id: "n2",
        title: "Urban Loft",
        location: "456 Elm Ave, Portland",
        price: 3200,
        priceFormatted: "$3,200",
        type: "RENT",
        beds: 1,
        baths: 1,
        area: 85,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuB4zNatD3vePhIZAi6OHHJKmamYSgeBNSKjEt32tvkkf4s6aBXCF8R4LNfDfPa9leA0t6N1OKOcP358WwZrnosbCBxSM7EaY2_P7qkx3MinRgmHQn7RvleNTwy8cLigMoR3iv0u83chBVbZYI6BcNMcqv80W-l1pIUgIWZcDIXEqtUatrsojSGfM0lTNDZpkBntBUkRY6NB4ZUymYNYvTHXKbO8NZ6N6uoyuuHqcaRWKzHCNXkOR3p-_EVFAHR8QwijIY_m1mefPZ4"],
        badge: "FOR RENT",
    },
    {
        id: "n3",
        title: "Highland Retreat",
        location: "789 Mountain Rd, Bend",
        price: 620000,
        priceFormatted: "$620,000",
        type: "SALE",
        beds: 2,
        baths: 2,
        area: 98,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuARQWC19e7mleUpjb8CWLztEv_svJeRFOaC2i-9r9GctFuX5Barzhfai9wNM1WW8bcGlqdFM32d3KPf7SItom5ijdHOz5rGGQPeT7PlWs8-y9LkfcsHLQqsLxalhxP94XJo76_mAMp7T2dVj3hPKHNzTDLLiS6ujSdSsyo3onxQthp4ZkVE8op92gyTLUUucaGaxO8vJvyhH3HuWB07EPqT1WsW0lr9Of5lUPonjG9eiqE1XiJXTqzXUZQt5JorfPwCO1MioZA_Zro"],
        badge: "FOR SALE",
    },
    {
        id: "n4",
        title: "Sea View Penthouse",
        location: "321 Ocean Dr, Miami",
        price: 4500,
        priceFormatted: "$4,500",
        type: "RENT",
        beds: 3,
        baths: 3,
        area: 180,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBGq4Phm0uDzCnjHAsnWpYTBVpOds_M6iOsJuRQQA5eUZHkztGgtc7eh_OE6wBeyW1-iZh7yyhROnvvmqkAZ9tyAWFGXk0FG52zU4kZ_EDLA0U0cRszy7byNXTeWe0_hS53SYmtCTEV8Y1AM-WxiIC38UMa15QwFDjXtCGQOxoh35K0Ol_70vfsxm0VqDbaWkr8tcEbLTLy0NXH_GcpGK4lAXizgxYOIlFWGyau-4OIfPZRpjCBDbz_qu3VlN201UUJGiuM9ajVd-U"],
        badge: "FOR RENT",
    },
    {
        id: "n5",
        title: "Central Studio",
        location: "555 Main St, Chicago",
        price: 550000,
        priceFormatted: "$550,000",
        type: "SALE",
        beds: 1,
        baths: 1,
        area: 50,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuA1w-Hb1289NqZKon3VK8bpmMiCDYYiAMT5egzTINo9m9wSZRHv-k-1IGTVoL1NT8YeZXJHa87JPNDIPrtrbP7jChHq0ypXF90uByhC6VA9O788_B4FY8JVg4chbWN9bcrn9-9FvVvfZX8Aj60Iqg_C8CsCA9DEnJqi2rJvzmK5UP5z-9XRTRjBneAPCa8iGgGWBD9yYKsziN6vn0ePBDGo3inieQtmbr46W31p6UfQ649XRxTm7ygOY2J-jxW1r0qWs8i97KGpkTE"],
        badge: "FOR SALE",
    },
    {
        id: "n6",
        title: "Garden Villa",
        location: "999 Oak Ln, Austin",
        price: 2800,
        priceFormatted: "$2,800",
        type: "RENT",
        beds: 2,
        baths: 2,
        area: 110,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCfGXdY0g51ojSg0GMeTW9ndLY3mpKK3oMtWxo2nwd_dwi1pgn1Boi_ovaDGIFhUA7nwu3WdBch8ZuHxoHu3QfgM5ceAsp8pglRVyCROWNcy9zeDNP2wqLoevyKGcaEyFYHYpIx2KK46nLWthnHiHugmkKw48kJsL8IjMO1bL3T1Zwt8bvQDTTUHTgB3GqZ2RU2asRzF1jVg0rLw3LWXXTq0YF1CsbhlWpYOuCEpH5bB8zkBlbKXR4At_M46AL8rJqn5c6BrPD5PP8"],
        badge: "FOR RENT",
    },
    {
        id: "n7",
        title: "Lakefront Mansion",
        location: "12 Tahoe Dr, Lake Tahoe",
        price: 2100000,
        priceFormatted: "$2,100,000",
        type: "SALE",
        beds: 4,
        baths: 3.5,
        area: 3200,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ9M7U6euA6_cXmYuXnej-N5IuawAW8ds-4G1mzfqmiBc13qXsPhf9_j_zTB8gfEunrBHo8xMsxYwCw_pl8fsxbxRkmyvLR1N9Tiye5ZJG7fwlLn9MwyBanXYhE0emGwp59es1FEyQTRQbmXLUKO74Yj34ZHqrqIkOtMKhP8CmRFvfoHT5LAe10105vUhKNkxIBvtt530nfLigSUTemOOcJMVNmsgactntRJUwOBU_TZzND7BYtDklr8uZcNYlQOK5U74-ufIf-E"],
        badge: "FOR SALE",
    },
    {
        id: "n8",
        title: "Downtown Condo",
        location: "888 Broadway, New York",
        price: 4200,
        priceFormatted: "$4,200",
        type: "RENT",
        beds: 2,
        baths: 2,
        area: 110,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuB4zNatD3vePhIZAi6OHHJKmamYSgeBNSKjEt32tvkkf4s6aBXCF8R4LNfDfPa9leA0t6N1OKOcP358WwZrnosbCBxSM7EaY2_P7qkx3MinRgmHQn7RvleNTwy8cLigMoR3iv0u83chBVbZYI6BcNMcqv80W-l1pIUgIWZcDIXEqtUatrsojSGfM0lTNDZpkBntBUkRY6NB4ZUymYNYvTHXKbO8NZ6N6uoyuuHqcaRWKzHCNXkOR3p-_EVFAHR8QwijIY_m1mefPZ4"],
        badge: "FOR RENT",
    },
    {
        id: "n9",
        title: "Desert Oasis",
        location: "123 Cactus Ln, Scottsdale",
        price: 1150000,
        priceFormatted: "$1,150,000",
        type: "SALE",
        beds: 3,
        baths: 2.5,
        area: 2400,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuARQWC19e7mleUpjb8CWLztEv_svJeRFOaC2i-9r9GctFuX5Barzhfai9wNM1WW8bcGlqdFM32d3KPf7SItom5ijdHOz5rGGQPeT7PlWs8-y9LkfcsHLQqsLxalhxP94XJo76_mAMp7T2dVj3hPKHNzTDLLiS6ujSdSsyo3onxQthp4ZkVE8op92gyTLUUucaGaxO8vJvyhH3HuWB07EPqT1WsW0lr9Of5lUPonjG9eiqE1XiJXTqzXUZQt5JorfPwCO1MioZA_Zro"],
        badge: "FOR SALE",
    },
    {
        id: "n10",
        title: "Sunny Beachhouse",
        location: "456 Ocean Way, Malibu",
        price: 8500,
        priceFormatted: "$8,500",
        type: "RENT",
        beds: 4,
        baths: 3,
        area: 2200,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBGq4Phm0uDzCnjHAsnWpYTBVpOds_M6iOsJuRQQA5eUZHkztGgtc7eh_OE6wBeyW1-iZh7yyhROnvvmqkAZ9tyAWFGXk0FG52zU4kZ_EDLA0U0cRszy7byNXTeWe0_hS53SYmtCTEV8Y1AM-WxiIC38UMa15QwFDjXtCGQOxoh35K0Ol_70vfsxm0VqDbaWkr8tcEbLTLy0NXH_GcpGK4lAXizgxYOIlFWGyau-4OIfPZRpjCBDbz_qu3VlN201UUJGiuM9ajVd-U"],
        badge: "FOR RENT",
    },
    {
        id: "n11",
        title: "Mountain Chalet",
        location: "789 Snow Peak, Aspen",
        price: 3400000,
        priceFormatted: "$3,400,000",
        type: "SALE",
        beds: 5,
        baths: 4,
        area: 3800,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuA1w-Hb1289NqZKon3VK8bpmMiCDYYiAMT5egzTINo9m9wSZRHv-k-1IGTVoL1NT8YeZXJHa87JPNDIPrtrbP7jChHq0ypXF90uByhC6VA9O788_B4FY8JVg4chbWN9bcrn9-9FvVvfZX8Aj60Iqg_C8CsCA9DEnJqi2rJvzmK5UP5z-9XRTRjBneAPCa8iGgGWBD9yYKsziN6vn0ePBDGo3inieQtmbr46W31p6UfQ649XRxTm7ygOY2J-jxW1r0qWs8i97KGpkTE"],
        badge: "FOR SALE",
    },
    {
        id: "n12",
        title: "Historic Townhouse",
        location: "321 Cobblestone Rd, Boston",
        price: 1750000,
        priceFormatted: "$1,750,000",
        type: "SALE",
        beds: 3,
        baths: 2,
        area: 1800,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCfGXdY0g51ojSg0GMeTW9ndLY3mpKK3oMtWxo2nwd_dwi1pgn1Boi_ovaDGIFhUA7nwu3WdBch8ZuHxoHu3QfgM5ceAsp8pglRVyCROWNcy9zeDNP2wqLoevyKGcaEyFYHYpIx2KK46nLWthnHiHugmkKw48kJsL8IjMO1bL3T1Zwt8bvQDTTUHTgB3GqZ2RU2asRzF1jVg0rLw3LWXXTq0YF1CsbhlWpYOuCEpH5bB8zkBlbKXR4At_M46AL8rJqn5c6BrPD5PP8"],
        badge: "FOR SALE",
    },
    {
        id: "n13",
        title: "Luxury Penthouse",
        location: "101 Skyline Blvd, San Francisco",
        price: 6500,
        priceFormatted: "$6,500",
        type: "RENT",
        beds: 2,
        baths: 2.5,
        area: 1500,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ9M7U6euA6_cXmYuXnej-N5IuawAW8ds-4G1mzfqmiBc13qXsPhf9_j_zTB8gfEunrBHo8xMsxYwCw_pl8fsxbxRkmyvLR1N9Tiye5ZJG7fwlLn9MwyBanXYhE0emGwp59es1FEyQTRQbmXLUKO74Yj34ZHqrqIkOtMKhP8CmRFvfoHT5LAe10105vUhKNkxIBvtt530nfLigSUTemOOcJMVNmsgactntRJUwOBU_TZzND7BYtDklr8uZcNYlQOK5U74-ufIf-E"],
        badge: "FOR RENT",
    },
    {
        id: "n14",
        title: "Suburban Estate",
        location: "555 Maple Dr, Dallas",
        price: 950000,
        priceFormatted: "$950,000",
        type: "SALE",
        beds: 4,
        baths: 3,
        area: 2800,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuB4zNatD3vePhIZAi6OHHJKmamYSgeBNSKjEt32tvkkf4s6aBXCF8R4LNfDfPa9leA0t6N1OKOcP358WwZrnosbCBxSM7EaY2_P7qkx3MinRgmHQn7RvleNTwy8cLigMoR3iv0u83chBVbZYI6BcNMcqv80W-l1pIUgIWZcDIXEqtUatrsojSGfM0lTNDZpkBntBUkRY6NB4ZUymYNYvTHXKbO8NZ6N6uoyuuHqcaRWKzHCNXkOR3p-_EVFAHR8QwijIY_m1mefPZ4"],
        badge: "FOR SALE",
    },
    {
        id: "n15",
        title: "Riverside Cabin",
        location: "222 River Rd, Asheville",
        price: 1800,
        priceFormatted: "$1,800",
        type: "RENT",
        beds: 2,
        baths: 1,
        area: 900,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuARQWC19e7mleUpjb8CWLztEv_svJeRFOaC2i-9r9GctFuX5Barzhfai9wNM1WW8bcGlqdFM32d3KPf7SItom5ijdHOz5rGGQPeT7PlWs8-y9LkfcsHLQqsLxalhxP94XJo76_mAMp7T2dVj3hPKHNzTDLLiS6ujSdSsyo3onxQthp4ZkVE8op92gyTLUUucaGaxO8vJvyhH3HuWB07EPqT1WsW0lr9Of5lUPonjG9eiqE1XiJXTqzXUZQt5JorfPwCO1MioZA_Zro"],
        badge: "FOR RENT",
    },
    {
        id: "n16",
        title: "Tech Hub Loft",
        location: "999 Innovation Way, San Jose",
        price: 3800,
        priceFormatted: "$3,800",
        type: "RENT",
        beds: 1,
        baths: 1.5,
        area: 1000,
        images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBGq4Phm0uDzCnjHAsnWpYTBVpOds_M6iOsJuRQQA5eUZHkztGgtc7eh_OE6wBeyW1-iZh7yyhROnvvmqkAZ9tyAWFGXk0FG52zU4kZ_EDLA0U0cRszy7byNXTeWe0_hS53SYmtCTEV8Y1AM-WxiIC38UMa15QwFDjXtCGQOxoh35K0Ol_70vfsxm0VqDbaWkr8tcEbLTLy0NXH_GcpGK4lAXizgxYOIlFWGyau-4OIfPZRpjCBDbz_qu3VlN201UUJGiuM9ajVd-U"],
        badge: "FOR RENT",
    }
];
